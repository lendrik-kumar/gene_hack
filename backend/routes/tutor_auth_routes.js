import express from 'express';
import {
    sendTutorRegistrationOTP,
    registerTutor,
    loginTutor,
    getTutorProfile,
    updateTutorProfile,
    uploadTutorProfilePicture,
    uploadVerificationDocuments,
    updateBankDetails,
    getTutorDashboard,
    logoutTutor,
    deleteTutorAccount
} from '../controllers/tutor_auth_controller.js';
import { authenticateTutorToken } from '../middlewares/tutor_auth_middleware.js';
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
router.post('/send-otp', otpRateLimit, validateEmail, sendTutorRegistrationOTP);
router.post('/verify-otp', validateOTP, verifyOtp);
router.post('/register', validateUserRegistration, checkEmailVerification, registerTutor);
router.post('/login', validateUserLogin, loginTutor);

// Protected routes (Require tutor authentication)
router.use(authenticateTutorToken);

router.get('/profile', getTutorProfile);
router.put('/profile', validateProfileUpdate, updateTutorProfile);
router.put('/profile-picture', uploadTutorProfilePicture);
router.post('/verification-documents', uploadVerificationDocuments);
router.put('/bank-details', updateBankDetails);
router.get('/dashboard', getTutorDashboard);
router.post('/logout', logoutTutor);
router.delete('/account', deleteTutorAccount);

export default router;
