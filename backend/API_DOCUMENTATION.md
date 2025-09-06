# EduGenius API Documentation

## 🚀 Complete API Reference

### Base URL
```
http://localhost:8000/api
```

---

## 🔐 Authentication APIs

### User Authentication (`/api/auth`)

#### 1. Send Registration OTP
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "email": "user@example.com"
}
```

#### 2. Verify OTP
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "email": "user@example.com",
  "otp": "123456"
}
```

#### 3. Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "SecurePass123!",
  "interestedIn": [1, 2, 3]
}
```

#### 4. User Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### 5. Get User Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <access_token>
```

#### 6. Update User Profile (Protected)
```http
PUT /api/auth/profile
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "John Smith",
  "interestedIn": [1, 2, 3, 4]
}
```

---

## 👨‍🏫 Tutor Authentication APIs

### Tutor Authentication (`/api/tutor`)

#### 1. Send Tutor Registration OTP
```http
POST /api/tutor/send-otp
Content-Type: application/json

{
  "email": "tutor@example.com"
}
```

#### 2. Verify Tutor OTP
```http
POST /api/tutor/verify-otp
Content-Type: application/json

{
  "email": "tutor@example.com",
  "otp": "123456"
}
```

#### 3. Register Tutor
```http
POST /api/tutor/register
Content-Type: application/json

{
  "name": "Dr. Jane Smith",
  "email": "tutor@example.com",
  "password": "SecurePass123!",
  "bio": "Experienced educator with 10+ years in programming",
  "specialization": ["JavaScript", "React", "Node.js"],
  "experience": 10,
  "education": [
    {
      "degree": "PhD in Computer Science",
      "institution": "MIT",
      "year": 2015
    }
  ],
  "languages": ["English", "Spanish"],
  "hourlyRate": 50
}
```

#### 4. Tutor Login
```http
POST /api/tutor/login
Content-Type: application/json

{
  "email": "tutor@example.com",
  "password": "SecurePass123!"
}
```

#### 5. Get Tutor Profile (Protected)
```http
GET /api/tutor/profile
Authorization: Bearer <tutor_access_token>
```

#### 6. Update Tutor Profile (Protected)
```http
PUT /api/tutor/profile
Authorization: Bearer <tutor_access_token>
Content-Type: application/json

{
  "bio": "Updated bio",
  "specialization": ["JavaScript", "React", "Node.js", "Python"],
  "experience": 12,
  "hourlyRate": 60
}
```

#### 7. Upload Verification Documents (Protected)
```http
POST /api/tutor/verification-documents
Authorization: Bearer <tutor_access_token>
Content-Type: application/json

{
  "documents": [
    {
      "type": "degree",
      "url": "https://cloudinary.com/degree.pdf"
    },
    {
      "type": "certificate",
      "url": "https://cloudinary.com/certificate.pdf"
    }
  ]
}
```

#### 8. Get Tutor Dashboard (Protected)
```http
GET /api/tutor/dashboard
Authorization: Bearer <tutor_access_token>
```

---

## 📚 Course Management APIs

### Course APIs (`/api/courses`)

#### 1. Get All Courses (Public)
```http
GET /api/courses?page=1&limit=10&category=programming&level=beginner&search=javascript
```

#### 2. Get Course by ID (Public)
```http
GET /api/courses/:id
```

#### 3. Create Course (Tutor Protected)
```http
POST /api/courses/tutor/create
Authorization: Bearer <tutor_access_token>
Content-Type: application/json

{
  "title": "Complete JavaScript Course",
  "description": "Learn JavaScript from scratch to advanced level",
  "shortDescription": "Master JavaScript programming",
  "thumbnail": "https://cloudinary.com/thumbnail.jpg",
  "category": "programming",
  "subcategory": ["javascript", "web-development"],
  "level": "beginner",
  "duration": {
    "total": 1200,
    "weeks": 8,
    "hoursPerWeek": 2.5
  },
  "price": {
    "amount": 99,
    "currency": "USD",
    "isFree": false
  },
  "prerequisites": ["Basic HTML knowledge"],
  "learningOutcomes": [
    "Master JavaScript fundamentals",
    "Build real-world projects",
    "Understand modern ES6+ features"
  ],
  "tags": ["javascript", "programming", "web-development"],
  "language": "English"
}
```

#### 4. Update Course (Tutor Protected)
```http
PUT /api/courses/tutor/:id
Authorization: Bearer <tutor_access_token>
Content-Type: application/json

{
  "title": "Updated Course Title",
  "description": "Updated course description"
}
```

#### 5. Delete Course (Tutor Protected)
```http
DELETE /api/courses/tutor/:id
Authorization: Bearer <tutor_access_token>
```

#### 6. Add Lesson to Course (Tutor Protected)
```http
POST /api/courses/tutor/:id/lessons
Authorization: Bearer <tutor_access_token>
Content-Type: application/json

{
  "lesson": {
    "title": "Introduction to Variables",
    "description": "Learn about JavaScript variables",
    "type": "video",
    "content": {
      "video": {
        "url": "https://cloudinary.com/video.mp4",
        "duration": 600,
        "thumbnail": "https://cloudinary.com/thumb.jpg"
      }
    },
    "duration": 10,
    "order": 1,
    "isPreview": true,
    "isPublished": true
  }
}
```

#### 7. Update Lesson (Tutor Protected)
```http
PUT /api/courses/tutor/:id/lessons/:lessonId
Authorization: Bearer <tutor_access_token>
Content-Type: application/json

{
  "lesson": {
    "title": "Updated Lesson Title",
    "description": "Updated lesson description"
  }
}
```

#### 8. Delete Lesson (Tutor Protected)
```http
DELETE /api/courses/tutor/:id/lessons/:lessonId
Authorization: Bearer <tutor_access_token>
```

#### 9. Publish Course (Tutor Protected)
```http
PUT /api/courses/tutor/:id/publish
Authorization: Bearer <tutor_access_token>
```

#### 10. Enroll in Course (User Protected)
```http
POST /api/courses/:id/enroll
Authorization: Bearer <user_access_token>
```

#### 11. Add Course Review (User Protected)
```http
POST /api/courses/:id/review
Authorization: Bearer <user_access_token>
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent course! Very well explained."
}
```

#### 12. Get User's Enrolled Courses (User Protected)
```http
GET /api/courses/user/enrolled
Authorization: Bearer <user_access_token>
```

#### 13. Get Tutor's Courses (Tutor Protected)
```http
GET /api/courses/tutor/my-courses
Authorization: Bearer <tutor_access_token>
```

---

## 📤 Upload APIs

### Upload APIs (`/api/upload`)

#### 1. Upload Video (Tutor Protected)
```http
POST /api/upload/video
Authorization: Bearer <tutor_access_token>
Content-Type: multipart/form-data

Form Data:
- video: [video file]
```

#### 2. Upload Video Thumbnail (Tutor Protected)
```http
POST /api/upload/video-thumbnail
Authorization: Bearer <tutor_access_token>
Content-Type: multipart/form-data

Form Data:
- thumbnail: [image file]
```

#### 3. Upload Course Thumbnail (Tutor Protected)
```http
POST /api/upload/course-thumbnail
Authorization: Bearer <tutor_access_token>
Content-Type: multipart/form-data

Form Data:
- thumbnail: [image file]
```

#### 4. Upload Profile Picture (User Protected)
```http
POST /api/upload/profile-picture
Authorization: Bearer <user_access_token>
Content-Type: multipart/form-data

Form Data:
- profilePicture: [image file]
```

#### 5. Upload Tutor Profile Picture (Tutor Protected)
```http
POST /api/upload/tutor/profile-picture
Authorization: Bearer <tutor_access_token>
Content-Type: multipart/form-data

Form Data:
- profilePicture: [image file]
```

#### 6. Upload Document (Tutor Protected)
```http
POST /api/upload/document
Authorization: Bearer <tutor_access_token>
Content-Type: multipart/form-data

Form Data:
- document: [document file]
```

---

## 📊 Response Formats

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    // Validation errors (if any)
  ]
}
```

---

## 🔒 Authentication

### JWT Token Format
```
Authorization: Bearer <access_token>
```

### Token Types
- **User Token**: For student/learner operations
- **Tutor Token**: For instructor/tutor operations

---

## 📝 Course Schema

### Course Fields
- `title` - Course title (required)
- `description` - Detailed course description (required)
- `shortDescription` - Brief course summary
- `thumbnail` - Course thumbnail URL (required)
- `category` - Course category (required)
- `subcategory` - Array of subcategories
- `level` - Difficulty level (beginner/intermediate/advanced/expert)
- `duration` - Course duration in minutes
- `price` - Pricing information
- `instructor` - Tutor ID (required)
- `lessons` - Array of lesson objects
- `prerequisites` - Array of prerequisites
- `learningOutcomes` - Array of learning objectives
- `tags` - Array of search tags
- `language` - Course language
- `status` - Course status (draft/published/archived/suspended)
- `isFeatured` - Featured course flag
- `certificate` - Certificate configuration
- `analytics` - Course analytics data

### Lesson Schema
- `title` - Lesson title (required)
- `description` - Lesson description
- `type` - Lesson type (video/text/quiz/assignment/live)
- `content` - Lesson content object
- `duration` - Lesson duration in minutes
- `order` - Lesson order in course (required)
- `isPreview` - Preview lesson flag
- `isPublished` - Published status
- `resources` - Array of lesson resources

---

## 👨‍🏫 Tutor Schema

### Tutor Fields
- `name` - Tutor name (required)
- `email` - Unique email (required)
- `password` - Hashed password (required)
- `pp` - Profile picture URL
- `bio` - Tutor biography
- `specialization` - Array of specializations
- `experience` - Years of experience
- `education` - Array of education records
- `courses` - Array of course IDs
- `rating` - Rating information
- `students` - Array of student IDs
- `totalStudents` - Total student count
- `earnings` - Earnings information
- `isVerified` - Email verification status
- `verificationStatus` - Verification approval status
- `verificationDocuments` - Array of verification documents
- `bankDetails` - Banking information
- `socialLinks` - Social media links
- `availability` - Availability schedule
- `languages` - Array of languages spoken
- `hourlyRate` - Hourly rate for tutoring
- `isActive` - Account status

---

## 🚀 Getting Started

### 1. Start the Server
```bash
npm run dev
```

### 2. Test Health Endpoint
```http
GET http://localhost:5000/health
```

### 3. Register a User
```bash
# Send OTP
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com"}'

# Verify OTP and Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "user@example.com",
    "password": "SecurePass123!",
    "interestedIn": [1, 2, 3]
  }'
```

### 4. Register a Tutor
```bash
# Send OTP
curl -X POST http://localhost:5000/api/tutor/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "tutor@example.com"}'

# Verify OTP and Register
curl -X POST http://localhost:5000/api/tutor/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Jane Smith",
    "email": "tutor@example.com",
    "password": "SecurePass123!",
    "bio": "Experienced educator",
    "specialization": ["JavaScript", "React"],
    "experience": 10
  }'
```

---

## 🔧 Environment Variables

Make sure to set up these environment variables:

```env
MONGODB_URI=mongodb://localhost:27017/edugenius
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
REDIS_URL=redis://localhost:6379
FRONTEND_URL=http://localhost:5173
```

---

## 📈 API Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

---

**EduGenius API** - Complete education platform backend! 🎓✨
