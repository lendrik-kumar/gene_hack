import express from 'express';
import multer from 'multer';
import {
    uploadVideo,
    uploadVideoThumbnail,
    uploadCourseThumbnail,
    uploadProfilePicture,
    uploadDocument,
    getUploadProgress
} from '../controllers/video_upload_controller.js';
import { authenticateToken } from '../middlewares/auth_middleware.js';
import { authenticateTutorToken } from '../middlewares/tutor_auth_middleware.js';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 100 * 1024 * 1024 // 100MB limit
    }
});

// Video upload routes (Tutor only)
router.post('/video', authenticateTutorToken, upload.single('video'), uploadVideo);
router.post('/video-thumbnail', authenticateTutorToken, upload.single('thumbnail'), uploadVideoThumbnail);

// Course thumbnail upload (Tutor only)
router.post('/course-thumbnail', authenticateTutorToken, upload.single('thumbnail'), uploadCourseThumbnail);

// Profile picture upload (Both users and tutors)
router.post('/profile-picture', authenticateToken, upload.single('profilePicture'), uploadProfilePicture);
router.post('/tutor/profile-picture', authenticateTutorToken, upload.single('profilePicture'), uploadProfilePicture);

// Document upload (Tutor only for verification documents)
router.post('/document', authenticateTutorToken, upload.single('document'), uploadDocument);

// Upload progress tracking
router.get('/progress/:uploadId', getUploadProgress);

export default router;
