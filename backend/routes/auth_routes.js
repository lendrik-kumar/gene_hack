import express from 'express';
import {
    sendRegistrationOTP,
    registerUser,
    loginUser,
    sendPasswordResetOTP,
    resetPassword,
    getUserProfile,
    updateUserProfile,
    uploadProfilePicture,
    refreshToken,
    logoutUser,
    deleteAccount
} from '../controllers/user_auth_controller.js';
import { authenticateToken } from '../middlewares/auth_middleware.js';
import { verifyOtp, checkEmailVerification, otpRateLimit } from '../middlewares/otp_verify.js';
import {
    validateUserRegistration,
    validateUserLogin,
    validateOTP,
    validatePasswordReset,
    validateNewPassword,
    validateProfileUpdate,
    validateEmail
} from '../middlewares/validation.js';

const router = express.Router();

// Public routes
router.post('/send-otp', otpRateLimit, validateEmail, sendRegistrationOTP);
router.post('/verify-otp', validateOTP, verifyOtp);
router.post('/register', validateUserRegistration, checkEmailVerification, registerUser);
router.post('/login', validateUserLogin, loginUser);
router.post('/send-reset-otp', otpRateLimit, validatePasswordReset, sendPasswordResetOTP);
router.post('/reset-password', validateNewPassword, checkEmailVerification, resetPassword);
router.post('/refresh-token', refreshToken);

// Protected routes
router.use(authenticateToken); // All routes below require authentication

router.get('/profile', getUserProfile);
router.put('/profile', validateProfileUpdate, updateUserProfile);
router.put('/profile-picture', uploadProfilePicture);
router.post('/logout', logoutUser);
router.delete('/account', deleteAccount);

export default router;
