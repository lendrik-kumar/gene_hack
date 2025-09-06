import { redis } from "../utils/redis.js";
import { config } from "../config/config.js";

// Verify OTP middleware
export const verifyOtp = async (req, res, next) => {
    try {
        const { email, otp } = req.body;
    
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: 'Email and OTP are required'
            });
        }
        
        const sentOtp = await redis.get(`otp:${email}`);
        if (!sentOtp) { 
            return res.status(400).json({
                success: false,
                message: 'OTP expired or not found. Please request a new one.'
            });
        }
    
        if (sentOtp !== otp) {
            return res.status(401).json({
                success: false,
                message: 'Invalid OTP'
            });
        }
    
        // Mark email as verified temporarily
        await redis.set(`verified:${email}`, 'true', 'EX', 600);
        await redis.del(`otp:${email}`);
    
        req.verifiedEmail = email;
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to verify OTP'
        });
    }
};

// Check if email is verified (for use in other routes)
export const checkEmailVerification = async (req, res, next) => {
    try {
        const { email } = req.body;
        
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }
        
        const isVerified = await redis.get(`verified:${email}`);
        if (!isVerified) {
            return res.status(400).json({
                success: false,
                message: 'Email not verified. Please verify your email first.'
            });
        }
        
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to check email verification'
        });
    }
};

// Rate limiting for OTP requests
export const otpRateLimit = async (req, res, next) => {
    try {
        const { email } = req.body;
        const key = `otp_attempts:${email}`;
        
        const attempts = await redis.get(key);
        const attemptCount = attempts ? parseInt(attempts) : 0;
        
        if (attemptCount >= config.MAX_OTP_ATTEMPTS) {
            return res.status(429).json({
                success: false,
                message: 'Too many OTP attempts. Please try again later.'
            });
        }
        
        // Increment attempt count
        await redis.set(key, attemptCount + 1, 'EX', 360); // 1 hour expiry
        
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Rate limiting error'
        });
    }
};