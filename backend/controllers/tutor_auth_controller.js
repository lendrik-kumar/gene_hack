import { redis } from '../utils/redis.js';
import Tutor from '../models/tutor_model.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateTokenPair, verifyToken } from '../utils/jwt.js';
import { generateOTP, generateVerificationToken, generateResetToken, hashToken } from '../utils/otp.js';
import { sendOTPEmail, sendWelcomeEmail, sendPasswordResetEmail } from '../utils/mock_email.js';
import { config } from '../config/config.js';

// Send OTP for tutor registration
export const sendTutorRegistrationOTP = async (req, res) => {
    try {
        const { email } = req.body;

        // Check if tutor already exists
        const existingTutor = await Tutor.findOne({ email });
        if (existingTutor) {
            return res.status(400).json({
                success: false,
                message: 'Tutor already exists with this email'
            });
        }

        // Generate and store OTP
        const otp = generateOTP();
        await redis.set(`otp:tutor:${email}`, otp, 'EX', config.OTP_EXPIRE_TIME * 60);

        // Send OTP email
        await sendOTPEmail(email, otp, 'Tutor');

        res.status(200).json({
            success: true,
            message: 'OTP sent to your email address'
        });
    } catch (error) {
        console.error('Send tutor OTP error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send OTP'
        });
    }
};

// Verify OTP and register tutor
export const registerTutor = async (req, res) => {
    try {
        const { 
            name, 
            email, 
            password, 
            bio, 
            specialization, 
            experience, 
            education, 
            languages, 
            hourlyRate 
        } = req.body;

        // Check if email is verified
        const isVerified = await redis.get(`verified:tutor:${email}`);
        if (!isVerified) {
            return res.status(400).json({
                success: false,
                message: 'Email not verified. Please verify your email first.'
            });
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Create tutor
        const tutor = await Tutor.create({
            name,
            email,
            password: hashedPassword,
            bio,
            specialization,
            experience,
            education,
            languages,
            hourlyRate,
            isVerified: true
        });

        // Generate tokens
        const { accessToken, refreshToken } = generateTokenPair(tutor);

        // Set cookies
        res.cookie('tutor_jwt', accessToken, {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: config.NODE_ENV === 'production' ? 'None' : 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        // Clean up verification
        await redis.del(`verified:tutor:${email}`);

        // Send welcome email
        await sendWelcomeEmail(email, name);

        res.status(201).json({
            success: true,
            message: 'Tutor registered successfully',
            data: {
                tutor: tutor.fullProfile,
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        console.error('Tutor registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to register tutor'
        });
    }
};

// Tutor login
export const loginTutor = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find tutor
        const tutor = await Tutor.findOne({ email });
        if (!tutor) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Check if account is active
        if (!tutor.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated'
            });
        }

        // Verify password
        const isPasswordValid = await comparePassword(password, tutor.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Update last login
        tutor.lastLogin = new Date();
        await tutor.save();

        // Generate tokens
        const { accessToken, refreshToken } = generateTokenPair(tutor);

        // Set cookies
        res.cookie('tutor_jwt', accessToken, {
            httpOnly: true,
            secure: config.NODE_ENV === 'production',
            sameSite: config.NODE_ENV === 'production' ? 'None' : 'Lax',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                tutor: tutor.fullProfile,
                accessToken,
                refreshToken
            }
        });
    } catch (error) {
        console.error('Tutor login error:', error);
        res.status(500).json({
            success: false,
            message: 'Login failed'
        });
    }
};

// Get tutor profile
export const getTutorProfile = async (req, res) => {
    try {
        const tutor = await Tutor.findById(req.tutor._id).populate('courses');
        
        res.status(200).json({
            success: true,
            data: {
                tutor: tutor.fullProfile
            }
        });
    } catch (error) {
        console.error('Get tutor profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get tutor profile'
        });
    }
};

// Update tutor profile
export const updateTutorProfile = async (req, res) => {
    try {
        const { 
            name, 
            bio, 
            specialization, 
            experience, 
            education, 
            languages, 
            hourlyRate,
            socialLinks,
            availability
        } = req.body;
        const tutorId = req.tutor._id;

        const updateData = {};
        if (name) updateData.name = name;
        if (bio) updateData.bio = bio;
        if (specialization) updateData.specialization = specialization;
        if (experience !== undefined) updateData.experience = experience;
        if (education) updateData.education = education;
        if (languages) updateData.languages = languages;
        if (hourlyRate !== undefined) updateData.hourlyRate = hourlyRate;
        if (socialLinks) updateData.socialLinks = socialLinks;
        if (availability) updateData.availability = availability;

        const tutor = await Tutor.findByIdAndUpdate(
            tutorId,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            data: {
                tutor: tutor.fullProfile
            }
        });
    } catch (error) {
        console.error('Update tutor profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
};

// Upload tutor profile picture
export const uploadTutorProfilePicture = async (req, res) => {
    try {
        const { pp } = req.body; // Cloudinary URL from frontend
        const tutorId = req.tutor._id;

        const tutor = await Tutor.findByIdAndUpdate(
            tutorId,
            { pp },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Profile picture updated successfully',
            data: {
                tutor: tutor.fullProfile
            }
        });
    } catch (error) {
        console.error('Upload tutor profile picture error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload profile picture'
        });
    }
};

// Upload verification documents
export const uploadVerificationDocuments = async (req, res) => {
    try {
        const { documents } = req.body; // Array of {type, url}
        const tutorId = req.tutor._id;

        const tutor = await Tutor.findByIdAndUpdate(
            tutorId,
            { 
                $push: { 
                    verificationDocuments: { 
                        $each: documents.map(doc => ({
                            type: doc.type,
                            url: doc.url,
                            uploadedAt: new Date()
                        }))
                    }
                }
            },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Verification documents uploaded successfully',
            data: {
                tutor: tutor.fullProfile
            }
        });
    } catch (error) {
        console.error('Upload verification documents error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload verification documents'
        });
    }
};

// Update bank details
export const updateBankDetails = async (req, res) => {
    try {
        const { bankDetails } = req.body;
        const tutorId = req.tutor._id;

        const tutor = await Tutor.findByIdAndUpdate(
            tutorId,
            { bankDetails },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Bank details updated successfully',
            data: {
                tutor: tutor.fullProfile
            }
        });
    } catch (error) {
        console.error('Update bank details error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update bank details'
        });
    }
};

// Get tutor dashboard stats
export const getTutorDashboard = async (req, res) => {
    try {
        const tutorId = req.tutor._id;
        const tutor = await Tutor.findById(tutorId).populate('courses students');

        const stats = {
            totalCourses: tutor.courses.length,
            totalStudents: tutor.totalStudents,
            totalEarnings: tutor.earnings.total,
            monthlyEarnings: tutor.earnings.monthly,
            averageRating: tutor.rating.average,
            ratingCount: tutor.rating.count,
            verificationStatus: tutor.verificationStatus,
            recentStudents: tutor.students.slice(-5),
            recentCourses: tutor.courses.slice(-5)
        };

        res.status(200).json({
            success: true,
            data: {
                stats,
                tutor: tutor.publicProfile
            }
        });
    } catch (error) {
        console.error('Get tutor dashboard error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get dashboard data'
        });
    }
};

// Logout tutor
export const logoutTutor = async (req, res) => {
    try {
        // Clear cookie
        res.clearCookie('tutor_jwt', {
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
        console.error('Tutor logout error:', error);
        res.status(500).json({
            success: false,
            message: 'Logout failed'
        });
    }
};

// Delete tutor account
export const deleteTutorAccount = async (req, res) => {
    try {
        const tutorId = req.tutor._id;

        // Deactivate account instead of deleting
        await Tutor.findByIdAndUpdate(tutorId, { isActive: false });

        // Clear cookie
        res.clearCookie('tutor_jwt', {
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
        console.error('Delete tutor account error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete account'
        });
    }
};
