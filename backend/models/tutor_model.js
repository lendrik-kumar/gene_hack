import mongoose from "mongoose";

const tutorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minlength: [2, "Name must be at least 2 characters long"],
        maxlength: [50, "Name cannot exceed 50 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters long"]
    },
    pp: {
        type: String, // Cloudinary URL
        default: null
    },
    bio: {
        type: String,
        maxlength: [500, "Bio cannot exceed 500 characters"],
        default: ""
    },
    specialization: [{
        type: String,
        trim: true
    }],
    experience: {
        type: Number,
        min: [0, "Experience cannot be negative"],
        default: 0
    },
    education: [{
        degree: {
            type: String,
            required: true
        },
        institution: {
            type: String,
            required: true
        },
        year: {
            type: Number,
            required: true
        }
    }],
    courses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }],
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
        }
    },
    students: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    totalStudents: {
        type: Number,
        default: 0
    },
    earnings: {
        total: {
            type: Number,
            default: 0
        },
        monthly: {
            type: Number,
            default: 0
        }
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verificationStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    verificationDocuments: [{
        type: {
            type: String,
            enum: ['id', 'degree', 'certificate', 'portfolio']
        },
        url: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    bankDetails: {
        accountNumber: String,
        bankName: String,
        ifscCode: String,
        accountHolderName: String
    },
    socialLinks: {
        linkedin: String,
        twitter: String,
        website: String,
        youtube: String
    },
    availability: {
        timezone: {
            type: String,
            default: 'UTC'
        },
        schedule: [{
            day: {
                type: String,
                enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
            },
            startTime: String,
            endTime: String,
            isAvailable: {
                type: Boolean,
                default: true
            }
        }]
    },
    languages: [{
        type: String,
        trim: true
    }],
    hourlyRate: {
        type: Number,
        min: [0, "Hourly rate cannot be negative"],
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastLogin: {
        type: Date,
        default: null
    },
    verificationToken: {
        type: String,
        default: null
    },
    resetPasswordToken: {
        type: String,
        default: null
    },
    resetPasswordExpires: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

// Index for better query performance
tutorSchema.index({ specialization: 1 });
tutorSchema.index({ rating: -1 });
tutorSchema.index({ isVerified: 1 });
tutorSchema.index({ createdAt: -1 });

// Virtual for tutor's public profile
tutorSchema.virtual('publicProfile').get(function() {
    return {
        id: this._id,
        name: this.name,
        email: this.email,
        pp: this.pp,
        bio: this.bio,
        specialization: this.specialization,
        experience: this.experience,
        education: this.education,
        rating: this.rating,
        totalStudents: this.totalStudents,
        isVerified: this.isVerified,
        socialLinks: this.socialLinks,
        languages: this.languages,
        hourlyRate: this.hourlyRate,
        createdAt: this.createdAt
    };
});

// Virtual for tutor's full profile (for authenticated access)
tutorSchema.virtual('fullProfile').get(function() {
    return {
        id: this._id,
        name: this.name,
        email: this.email,
        pp: this.pp,
        bio: this.bio,
        specialization: this.specialization,
        experience: this.experience,
        education: this.education,
        courses: this.courses,
        rating: this.rating,
        students: this.students,
        totalStudents: this.totalStudents,
        earnings: this.earnings,
        isVerified: this.isVerified,
        verificationStatus: this.verificationStatus,
        socialLinks: this.socialLinks,
        availability: this.availability,
        languages: this.languages,
        hourlyRate: this.hourlyRate,
        lastLogin: this.lastLogin,
        createdAt: this.createdAt,
        updatedAt: this.updatedAt
    };
});

// Ensure virtual fields are serialized
tutorSchema.set('toJSON', { virtuals: true });
tutorSchema.set('toObject', { virtuals: true });

const Tutor = mongoose.model('Tutor', tutorSchema);

export default Tutor;
