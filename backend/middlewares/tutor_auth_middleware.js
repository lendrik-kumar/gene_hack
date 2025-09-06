import { verifyToken } from '../utils/jwt.js';
import Tutor from '../models/tutor_model.js';

// Verify JWT token for tutors from Authorization header
export const authenticateTutorToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            });
        }

        const decoded = verifyToken(token);
        const tutor = await Tutor.findById(decoded.id).select('-password');

        if (!tutor) {
            return res.status(401).json({
                success: false,
                message: 'Invalid token. Tutor not found.'
            });
        }

        if (!tutor.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated.'
            });
        }

        req.tutor = tutor;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token.'
        });
    }
};

// Verify JWT token for tutors from cookies
export const authenticateTutorCookie = async (req, res, next) => {
    try {
        const token = req.cookies.tutor_jwt;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. No token provided.'
            });
        }

        const decoded = verifyToken(token);
        const tutor = await Tutor.findById(decoded.id).select('-password');

        if (!tutor) {
            return res.status(401).json({
                success: false,
                message: 'Invalid token. Tutor not found.'
            });
        }

        if (!tutor.isActive) {
            return res.status(401).json({
                success: false,
                message: 'Account is deactivated.'
            });
        }

        req.tutor = tutor;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token.'
        });
    }
};

// Check if tutor is verified
export const requireTutorVerification = (req, res, next) => {
    if (!req.tutor.isVerified) {
        return res.status(403).json({
            success: false,
            message: 'Please verify your email address to access this resource.'
        });
    }
    next();
};

// Check if tutor verification is approved
export const requireTutorApproval = (req, res, next) => {
    if (req.tutor.verificationStatus !== 'approved') {
        return res.status(403).json({
            success: false,
            message: 'Your tutor verification is pending approval.'
        });
    }
    next();
};

// Optional tutor authentication (doesn't fail if no token)
export const optionalTutorAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1];

        if (token) {
            const decoded = verifyToken(token);
            const tutor = await Tutor.findById(decoded.id).select('-password');
            if (tutor && tutor.isActive) {
                req.tutor = tutor;
            }
        }
        next();
    } catch (error) {
        // Continue without authentication
        next();
    }
};
