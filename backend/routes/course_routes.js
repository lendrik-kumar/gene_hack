import express from 'express';
import {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
    addLesson,
    updateLesson,
    deleteLesson,
    enrollInCourse,
    addCourseReview,
    getUserCourses,
    getTutorCourses,
    publishCourse
} from '../controllers/course_controller.js';
import { authenticateToken } from '../middlewares/auth_middleware.js';
import { authenticateTutorToken } from '../middlewares/tutor_auth_middleware.js';
import { optionalAuth } from '../middlewares/auth_middleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllCourses);
router.get('/:id', optionalAuth, getCourseById);

// User routes (require user authentication)
router.use('/user', authenticateToken);
router.get('/user/enrolled', getUserCourses);
router.post('/:id/enroll', enrollInCourse);
router.post('/:id/review', addCourseReview);

// Tutor routes (require tutor authentication)
router.use('/tutor', authenticateTutorToken);
router.post('/tutor/create', createCourse);
router.get('/tutor/my-courses', getTutorCourses);
router.put('/tutor/:id', updateCourse);
router.delete('/tutor/:id', deleteCourse);
router.post('/tutor/:id/lessons', addLesson);
router.put('/tutor/:id/lessons/:lessonId', updateLesson);
router.delete('/tutor/:id/lessons/:lessonId', deleteLesson);
router.put('/tutor/:id/publish', publishCourse);

export default router;
