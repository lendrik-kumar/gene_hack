import Course from '../models/course.js';
import Tutor from '../models/tutor_model.js';
import User from '../models/user_model.js';

// Create a new course
export const createCourse = async (req, res) => {
    try {
        const {
            title,
            description,
            shortDescription,
            thumbnail,
            category,
            subcategory,
            level,
            duration,
            price,
            prerequisites,
            learningOutcomes,
            tags,
            language,
            maxStudents,
            certificate
        } = req.body;

        const instructor = req.tutor._id;

        const course = await Course.create({
            title,
            description,
            shortDescription,
            thumbnail,
            category,
            subcategory,
            level,
            duration,
            price,
            instructor,
            prerequisites,
            learningOutcomes,
            tags,
            language,
            maxStudents,
            certificate
        });

        // Add course to tutor's courses array
        await Tutor.findByIdAndUpdate(
            instructor,
            { $push: { courses: course._id } }
        );

        res.status(201).json({
            success: true,
            message: 'Course created successfully',
            data: {
                course: course.details
            }
        });
    } catch (error) {
        console.error('Create course error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create course'
        });
    }
};

// Get all courses with filtering and pagination
export const getAllCourses = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            category,
            level,
            minPrice,
            maxPrice,
            search,
            sortBy = 'createdAt',
            sortOrder = 'desc',
            status = 'published'
        } = req.query;

        const query = { status, isActive: true };

        // Apply filters
        if (category) query.category = category;
        if (level) query.level = level;
        if (minPrice || maxPrice) {
            query['price.amount'] = {};
            if (minPrice) query['price.amount'].$gte = parseFloat(minPrice);
            if (maxPrice) query['price.amount'].$lte = parseFloat(maxPrice);
        }
        if (search) {
            query.$text = { $search: search };
        }

        const sortOptions = {};
        sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

        const courses = await Course.find(query)
            .populate('instructor', 'name pp rating')
            .sort(sortOptions)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .select('summary');

        const total = await Course.countDocuments(query);

        res.status(200).json({
            success: true,
            data: {
                courses,
                pagination: {
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(total / limit),
                    totalCourses: total,
                    hasNext: page < Math.ceil(total / limit),
                    hasPrev: page > 1
                }
            }
        });
    } catch (error) {
        console.error('Get all courses error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch courses'
        });
    }
};

// Get course by ID
export const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;

        const course = await Course.findById(id)
            .populate('instructor', 'name pp bio specialization rating')
            .populate('reviews.user', 'name pp');

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        // Increment view count
        await Course.findByIdAndUpdate(id, {
            $inc: { 'analytics.views': 1 }
        });

        res.status(200).json({
            success: true,
            data: {
                course: course.details
            }
        });
    } catch (error) {
        console.error('Get course by ID error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch course'
        });
    }
};

// Update course
export const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        const instructorId = req.tutor._id;

        // Check if course exists and belongs to the instructor
        const course = await Course.findOne({ _id: id, instructor: instructorId });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or you are not authorized to update it'
            });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        ).populate('instructor', 'name pp rating');

        res.status(200).json({
            success: true,
            message: 'Course updated successfully',
            data: {
                course: updatedCourse.details
            }
        });
    } catch (error) {
        console.error('Update course error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update course'
        });
    }
};

// Delete course
export const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const instructorId = req.tutor._id;

        // Check if course exists and belongs to the instructor
        const course = await Course.findOne({ _id: id, instructor: instructorId });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or you are not authorized to delete it'
            });
        }

        // Soft delete - set isActive to false
        await Course.findByIdAndUpdate(id, { isActive: false });

        // Remove course from tutor's courses array
        await Tutor.findByIdAndUpdate(
            instructorId,
            { $pull: { courses: id } }
        );

        res.status(200).json({
            success: true,
            message: 'Course deleted successfully'
        });
    } catch (error) {
        console.error('Delete course error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete course'
        });
    }
};

// Add lesson to course
export const addLesson = async (req, res) => {
    try {
        const { id } = req.params;
        const { lesson } = req.body;
        const instructorId = req.tutor._id;

        // Check if course exists and belongs to the instructor
        const course = await Course.findOne({ _id: id, instructor: instructorId });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or you are not authorized to modify it'
            });
        }

        // Set lesson order if not provided
        if (!lesson.order) {
            lesson.order = course.lessons.length + 1;
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            { $push: { lessons: lesson } },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Lesson added successfully',
            data: {
                course: updatedCourse.details
            }
        });
    } catch (error) {
        console.error('Add lesson error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to add lesson'
        });
    }
};

// Update lesson
export const updateLesson = async (req, res) => {
    try {
        const { id, lessonId } = req.params;
        const { lesson } = req.body;
        const instructorId = req.tutor._id;

        // Check if course exists and belongs to the instructor
        const course = await Course.findOne({ _id: id, instructor: instructorId });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or you are not authorized to modify it'
            });
        }

        const updatedCourse = await Course.findOneAndUpdate(
            { _id: id, 'lessons._id': lessonId },
            { $set: { 'lessons.$': lesson } },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Lesson updated successfully',
            data: {
                course: updatedCourse.details
            }
        });
    } catch (error) {
        console.error('Update lesson error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update lesson'
        });
    }
};

// Delete lesson
export const deleteLesson = async (req, res) => {
    try {
        const { id, lessonId } = req.params;
        const instructorId = req.tutor._id;

        // Check if course exists and belongs to the instructor
        const course = await Course.findOne({ _id: id, instructor: instructorId });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or you are not authorized to modify it'
            });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            { $pull: { lessons: { _id: lessonId } } },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Lesson deleted successfully',
            data: {
                course: updatedCourse.details
            }
        });
    } catch (error) {
        console.error('Delete lesson error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete lesson'
        });
    }
};

// Enroll user in course
export const enrollInCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        // Check if course exists
        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        // Check if user is already enrolled
        const existingEnrollment = course.students.find(
            student => student.user.toString() === userId.toString()
        );

        if (existingEnrollment) {
            return res.status(400).json({
                success: false,
                message: 'You are already enrolled in this course'
            });
        }

        // Check if course has reached max students
        if (course.maxStudents && course.students.length >= course.maxStudents) {
            return res.status(400).json({
                success: false,
                message: 'Course has reached maximum enrollment'
            });
        }

        // Add user to course students
        await Course.findByIdAndUpdate(
            id,
            {
                $push: {
                    students: {
                        user: userId,
                        enrolledAt: new Date()
                    }
                },
                $inc: { totalStudents: 1, 'analytics.enrollments': 1 }
            }
        );

        // Add course to user's courses
        await User.findByIdAndUpdate(
            userId,
            { $push: { courses: id } }
        );

        // Add user to tutor's students
        await Tutor.findByIdAndUpdate(
            course.instructor,
            {
                $addToSet: { students: userId },
                $inc: { totalStudents: 1 }
            }
        );

        res.status(200).json({
            success: true,
            message: 'Successfully enrolled in course'
        });
    } catch (error) {
        console.error('Enroll in course error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to enroll in course'
        });
    }
};

// Add course review
export const addCourseReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { rating, comment } = req.body;
        const userId = req.user._id;

        // Check if course exists
        const course = await Course.findById(id);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        // Check if user is enrolled
        const enrollment = course.students.find(
            student => student.user.toString() === userId.toString()
        );

        if (!enrollment) {
            return res.status(400).json({
                success: false,
                message: 'You must be enrolled in the course to review it'
            });
        }

        // Check if user already reviewed
        const existingReview = course.reviews.find(
            review => review.user.toString() === userId.toString()
        );

        if (existingReview) {
            return res.status(400).json({
                success: false,
                message: 'You have already reviewed this course'
            });
        }

        // Add review
        const newReview = {
            user: userId,
            rating,
            comment,
            createdAt: new Date()
        };

        await Course.findByIdAndUpdate(
            id,
            {
                $push: { reviews: newReview },
                $inc: {
                    'rating.count': 1,
                    [`rating.breakdown.${rating === 5 ? 'five' : rating === 4 ? 'four' : rating === 3 ? 'three' : rating === 2 ? 'two' : 'one'}`]: 1
                }
            }
        );

        // Recalculate average rating
        const updatedCourse = await Course.findById(id);
        const totalRating = updatedCourse.reviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = totalRating / updatedCourse.reviews.length;

        await Course.findByIdAndUpdate(id, {
            'rating.average': Math.round(averageRating * 10) / 10
        });

        res.status(200).json({
            success: true,
            message: 'Review added successfully'
        });
    } catch (error) {
        console.error('Add course review error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to add review'
        });
    }
};

// Get user's enrolled courses
export const getUserCourses = async (req, res) => {
    try {
        const userId = req.user._id;

        const courses = await Course.find({
            'students.user': userId,
            isActive: true
        })
        .populate('instructor', 'name pp rating')
        .select('summary');

        res.status(200).json({
            success: true,
            data: {
                courses
            }
        });
    } catch (error) {
        console.error('Get user courses error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch user courses'
        });
    }
};

// Get tutor's courses
export const getTutorCourses = async (req, res) => {
    try {
        const tutorId = req.tutor._id;

        const courses = await Course.find({
            instructor: tutorId,
            isActive: true
        })
        .populate('instructor', 'name pp rating')
        .select('details');

        res.status(200).json({
            success: true,
            data: {
                courses
            }
        });
    } catch (error) {
        console.error('Get tutor courses error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch tutor courses'
        });
    }
};

// Publish course
export const publishCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const instructorId = req.tutor._id;

        // Check if course exists and belongs to the instructor
        const course = await Course.findOne({ _id: id, instructor: instructorId });
        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or you are not authorized to publish it'
            });
        }

        // Check if course has lessons
        if (!course.lessons || course.lessons.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Course must have at least one lesson to be published'
            });
        }

        const updatedCourse = await Course.findByIdAndUpdate(
            id,
            { status: 'published' },
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: 'Course published successfully',
            data: {
                course: updatedCourse.details
            }
        });
    } catch (error) {
        console.error('Publish course error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to publish course'
        });
    }
};
