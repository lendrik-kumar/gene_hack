import { redis } from '../utils/redis.js';
import User from '../models/user_model.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateTokenPair, verifyToken } from '../utils/jwt.js';
import { generateOTP, generateVerificationToken, generateResetToken, hashToken } from '../utils/otp.js';
import { sendOTPEmail, sendWelcomeEmail, sendPasswordResetEmail } from '../utils/email.js';
import { config } from '../config/config.js';

// Send OTP for registration
export const sendRegistrationOTP = async (req, res) => {
    try {
        const { email } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists with this email'
            });
        }

        // Generate and store OTP
        const otp = generateOTP();
        await redis.set(`otp:${email}`, otp, 'EX', config.OTP_EXPIRE_TIME * 60);

        // Send OTP email
        await sendOTPEmail(email, otp, 'User');

        res.status(200).json({
            success: true,
            message: 'OTP sent to your email address'
        });
    } catch (error) {
        console.error('Send OTP error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send OTP'
        });
    }
};

// Verify OTP and register user
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, interestedIn = [] } = req.body;

        // Check if email is verified
        const isVerified = await redis.get(`verified:${email}`);
        if (!isVerified) {
            return res.status(400).json({
                success: false,
                message: 'Email not verified. Please verify your email first.'
            });
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            interestedIn,
            isVerified: true,
            signedUp: true
        });

        // Generate tokens
        const { accessToken, refreshToken } = generateTokenPair(user);

        // Set cookies
        res.cookie('jwt', accessToken, {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: config.NODE_ENV === 'production' ? 'None' : 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Clean up verification
        await redis.del(`verified:${email}`);

        // Send welcome email
        await sendWelcomeEmail(email, name);

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                user: user.profile,
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to register user'
        });
    }
};

// User login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Check if account is active
        if (!user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated'
            });
        }

        // Verify password
        const isPasswordValid = await comparePassword(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate tokens
        const { accessToken, refreshToken } = generateTokenPair(user);

        // Set cookies
        res.cookie('jwt', accessToken, {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: config.NODE_ENV === 'production' ? 'None' : 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user: user.profile,
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Login failed'
        });
    }
};

// Send password reset OTP
export const sendPasswordResetOTP = async (req, res) => {
    try {
        const { email } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found with this email'
            });
        }

        // Generate and store OTP
        const otp = generateOTP();
        await redis.set(`otp:${email}`, otp, 'EX', config.OTP_EXPIRE_TIME * 60);

        // Send OTP email
        await sendOTPEmail(email, otp, user.name);

        res.status(200).json({
            success: true,
            message: 'Password reset OTP sent to your email'
        });
    } catch (error) {
        console.error('Password reset OTP error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send password reset OTP'
        });
    }
};

// Reset password
export const resetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        // Check if email is verified
        const isVerified = await redis.get(`verified:${email}`);
        if (!isVerified) {
            return res.status(400).json({
                success: false,
                message: 'Email not verified. Please verify your email first.'
            });
        }

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Hash new password
        const hashedPassword = await hashPassword(newPassword);

        // Update password
        user.password = hashedPassword;
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        // Clean up verification
        await redis.del(`verified:${email}`);

        res.status(200).json({
            success: true,
            message: 'Password reset successfully'
        });
    } catch (error) {
        console.error('Password reset error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to reset password'
        });
    }
};

// Get user profile
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate('courses');
        
        res.status(200).json({
            success: true,
            data: {
                user: user.profile
            }
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get user profile'
        });
    }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
    try {
        const { name, interestedIn } = req.body;
        const userId = req.user._id;

        const updateData = {};
        if (name) updateData.name = name;
        if (interestedIn) updateData.interestedIn = interestedIn;

        const user = await User.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            data: {
                user: user.profile
            }
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
};

// Upload profile picture
export const uploadProfilePicture = async (req, res) => {
    try {
        const { pp } = req.body; // Cloudinary URL from frontend
        const userId = req.user._id;

        const user = await User.findByIdAndUpdate(
            userId,
            { pp },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Profile picture updated successfully',
            data: {
                user: user.profile
            }
        });
    } catch (error) {
        console.error('Upload profile picture error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload profile picture'
        });
    }
};

// Refresh token
export const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: 'Refresh token is required'
            });
        }

        const decoded = verifyToken(refreshToken);
        const user = await User.findById(decoded.id);

        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Invalid refresh token'
            });
        }

        const { accessToken, refreshToken: newRefreshToken } = generateTokenPair(user);

        res.status(200).json({
            success: true,
            data: {
                accessToken,
                refreshToken: newRefreshToken
            }
        });
    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid refresh token'
        });
    }
};

// Logout user
export const logoutUser = async (req, res) => {
    try {
        // Clear cookie
        res.clearCookie('jwt', {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: config.NODE_ENV === 'production' ? 'None' : 'Lax',
            path: '/'
        });

        res.status(200).json({
            success: true,
            message: 'Logout successful'
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            success: false,
            message: 'Logout failed'
        });
    }
};

// Delete user account
export const deleteAccount = async (req, res) => {
    try {
        const userId = req.user._id;

        // Deactivate account instead of deleting
        await User.findByIdAndUpdate(userId, { isActive: false });

        // Clear cookie
        res.clearCookie('jwt', {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: config.NODE_ENV === 'production' ? 'None' : 'Lax',
            path: '/'
        });

        res.status(200).json({
            success: true,
            message: 'Account deleted successfully'
        });
    } catch (error) {
        console.error('Delete account error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete account'
        });
    }
};
