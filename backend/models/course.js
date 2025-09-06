import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Course title is required"],
        trim: true,
        minlength: [5, "Title must be at least 5 characters long"],
        maxlength: [100, "Title cannot exceed 100 characters"]
    },
    description: {
        type: String,
        required: [true, "Course description is required"],
        minlength: [20, "Description must be at least 20 characters long"],
        maxlength: [1000, "Description cannot exceed 1000 characters"]
    },
    shortDescription: {
        type: String,
        maxlength: [200, "Short description cannot exceed 200 characters"],
        default: ""
    },
    thumbnail: {
        type: String, // Cloudinary URL
        required: [true, "Course thumbnail is required"]
    },
    category: {
        type: String,
        required: [true, "Course category is required"],
        enum: [
            'programming', 'design', 'business', 'marketing', 'data-science',
            'artificial-intelligence', 'web-development', 'mobile-development',
            'cybersecurity', 'cloud-computing', 'devops', 'blockchain',
            'digital-marketing', 'graphic-design', 'ui-ux', 'photography',
            'video-editing', 'music', 'language', 'mathematics', 'science',
            'history', 'literature', 'philosophy', 'psychology', 'other'
        ]
    },
    subcategory: [{
        type: String,
        trim: true
    }],
    level: {
        type: String,
        required: [true, "Course level is required"],
        enum: ['beginner', 'intermediate', 'advanced', 'expert'],
        default: 'beginner'
    },
    duration: {
        total: {
            type: Number, // in minutes
            required: [true, "Total duration is required"],
            min: [1, "Duration must be at least 1 minute"]
        },
        weeks: {
            type: Number,
            default: 1
        },
        hoursPerWeek: {
            type: Number,
            default: 1
        }
    },
    price: {
        amount: {
            type: Number,
            required: [true, "Course price is required"],
            min: [0, "Price cannot be negative"]
        },
        currency: {
            type: String,
            default: 'USD',
            enum: ['USD', 'EUR', 'GBP', 'INR', 'CAD', 'AUD']
        },
        isFree: {
            type: Boolean,
            default: false
        },
        discount: {
            percentage: {
                type: Number,
                min: 0,
                max: 100,
                default: 0
            },
            validUntil: Date
        }
    },
    instructor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tutor',
        required: [true, "Course instructor is required"]
    },
    students: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        enrolledAt: {
            type: Date,
            default: Date.now
        },
        progress: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },
        completedLessons: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Lesson'
        }],
        lastAccessed: {
            type: Date,
            default: Date.now
        }
    }],
    totalStudents: {
        type: Number,
        default: 0
    },
    rating: {
        average: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },
        count: {
            type: Number,
            default: 0
        },
        breakdown: {
            five: { type: Number, default: 0 },
            four: { type: Number, default: 0 },
            three: { type: Number, default: 0 },
            two: { type: Number, default: 0 },
            one: { type: Number, default: 0 }
        }
    },
    reviews: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5
        },
        comment: {
            type: String,
            maxlength: [500, "Review comment cannot exceed 500 characters"]
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    lessons: [{
        title: {
            type: String,
            required: true
        },
        description: String,
        type: {
            type: String,
            enum: ['video', 'text', 'quiz', 'assignment', 'live'],
            default: 'video'
        },
        content: {
            video: {
                url: String, // Cloudinary URL
                duration: Number, // in seconds
                thumbnail: String,
                subtitles: [{
                    language: String,
                    url: String
                }]
            },
            text: {
                content: String,
                format: {
                    type: String,
                    enum: ['markdown', 'html', 'plain'],
                    default: 'markdown'
                }
            },
            quiz: {
                questions: [{
                    question: String,
                    options: [String],
                    correctAnswer: Number,
                    explanation: String
                }],
                passingScore: {
                    type: Number,
                    default: 70
                }
            }
        },
        duration: {
            type: Number, // in minutes
            default: 0
        },
        order: {
            type: Number,
            required: true
        },
        isPreview: {
            type: Boolean,
            default: false
        },
        isPublished: {
            type: Boolean,
            default: false
        },
        resources: [{
            name: String,
            url: String,
            type: {
                type: String,
                enum: ['pdf', 'doc', 'ppt', 'zip', 'link', 'other']
            }
        }],
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    prerequisites: [{
        type: String,
        trim: true
    }],
    learningOutcomes: [{
        type: String,
        trim: true
    }],
    tags: [{
        type: String,
        trim: true,
        lowercase: true
    }],
    language: {
        type: String,
        default: 'English',
        enum: ['English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Other']
    },
    status: {
        type: String,
        enum: ['draft', 'published', 'archived', 'suspended'],
        default: 'draft'
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    enrollmentDeadline: Date,
    startDate: Date,
    endDate: Date,
    maxStudents: {
        type: Number,
        default: null
    },
    certificate: {
        available: {
            type: Boolean,
            default: false
        },
        requirements: {
            completionPercentage: {
                type: Number,
                default: 80
            },
            quizScore: {
                type: Number,
                default: 70
            }
        },
        template: String // Certificate template URL
    },
    analytics: {
        views: {
            type: Number,
            default: 0
        },
        enrollments: {
            type: Number,
            default: 0
        },
        completions: {
            type: Number,
            default: 0
        },
        averageRating: {
            type: Number,
            default: 0
        }
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Index for better query performance
courseSchema.index({ title: 'text', description: 'text', tags: 'text' });
courseSchema.index({ category: 1 });
courseSchema.index({ level: 1 });
courseSchema.index({ instructor: 1 });
courseSchema.index({ status: 1 });
courseSchema.index({ 'rating.average': -1 });
courseSchema.index({ totalStudents: -1 });
courseSchema.index({ createdAt: -1 });
courseSchema.index({ isFeatured: 1 });

// Virtual for course summary
courseSchema.virtual('summary').get(function() {
    return {
        id: this._id,
        title: this.title,
        description: this.shortDescription || this.description.substring(0, 200),
        thumbnail: this.thumbnail,
        category: this.category,
        level: this.level,
        duration: this.duration,
        price: this.price,
        instructor: this.instructor,
        totalStudents: this.totalStudents,
        rating: this.rating,
        status: this.status,
        isFeatured: this.isFeatured,
        createdAt: this.createdAt
    };
});

// Virtual for course details
courseSchema.virtual('details').get(function() {
    return {
        id: this._id,
        title: this.title,
        description: this.description,
        shortDescription: this.shortDescription,
        thumbnail: this.thumbnail,
        category: this.category,
        subcategory: this.subcategory,
        level: this.level,
        duration: this.duration,
        price: this.price,
        instructor: this.instructor,
        totalStudents: this.totalStudents,
        rating: this.rating,
        reviews: this.reviews,
        lessons: this.lessons,
        prerequisites: this.prerequisites,
        learningOutcomes: this.learningOutcomes,
        tags: this.tags,
        language: this.language,
        status: this.status,
        isFeatured: this.isFeatured,
        enrollmentDeadline: this.enrollmentDeadline,
        startDate: this.startDate,
        endDate: this.endDate,
        maxStudents: this.maxStudents,
        certificate: this.certificate,
        analytics: this.analytics,
        createdAt: this.createdAt,
        updatedAt: this.updatedAt
    };
});

// Ensure virtual fields are serialized
courseSchema.set('toJSON', { virtuals: true });
courseSchema.set('toObject', { virtuals: true });

const Course = mongoose.model('Course', courseSchema);

export default Course;
