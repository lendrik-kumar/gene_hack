# 🚀 Postman Testing Guide for EduGenius API

## 📋 Prerequisites

1. **Install Postman** - Download from [postman.com](https://www.postman.com/downloads/)
2. **Start the Server** - Make sure the backend server is running on `http://localhost:8000`
3. **Environment Setup** - Create a Postman environment with the base URL

---

## 🌐 Environment Setup

### Create Postman Environment
1. Click on **Environments** in Postman
2. Click **Create Environment**
3. Name: `EduGenius Local`
4. Add these variables:

| Variable | Initial Value | Current Value |
|----------|---------------|---------------|
| `base_url` | `http://localhost:8000` | `http://localhost:8000` |
| `user_token` | `` | `` |
| `tutor_token` | `` | `` |
| `user_email` | `user@example.com` | `user@example.com` |
| `tutor_email` | `tutor@example.com` | `tutor@example.com` |
| `course_id` | `` | `` |

---

## 🔐 1. User Authentication Testing

### 1.1 Health Check
```http
GET {{base_url}}/health
```
**Expected Response:**
```json
{
  "success": true,
  "message": "EduGenius API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 1.2 Send User Registration OTP
```http
POST {{base_url}}/api/auth/send-otp
Content-Type: application/json

{
  "email": "{{user_email}}"
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "OTP sent to your email address"
}
```

### 1.3 Verify User OTP
```http
POST {{base_url}}/api/auth/verify-otp
Content-Type: application/json

{
  "email": "{{user_email}}",
  "otp": "123456"
}
```
**Note:** Use the actual OTP received in your email

### 1.4 Register User
```http
POST {{base_url}}/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "{{user_email}}",
  "password": "SecurePass123!",
  "interestedIn": [1, 2, 3]
}
```
**Expected Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "user@example.com",
      "isVerified": true
    },
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```
**Action:** Copy the `accessToken` and set it as `{{user_token}}` in your environment

### 1.5 User Login
```http
POST {{base_url}}/api/auth/login
Content-Type: application/json

{
  "email": "{{user_email}}",
  "password": "SecurePass123!"
}
```

### 1.6 Get User Profile (Protected)
```http
GET {{base_url}}/api/auth/profile
Authorization: Bearer {{user_token}}
```

### 1.7 Update User Profile (Protected)
```http
PUT {{base_url}}/api/auth/profile
Authorization: Bearer {{user_token}}
Content-Type: application/json

{
  "name": "John Smith",
  "interestedIn": [1, 2, 3, 4]
}
```

---

## 👨‍🏫 2. Tutor Authentication Testing

### 2.1 Send Tutor Registration OTP
```http
POST {{base_url}}/api/tutor/send-otp
Content-Type: application/json

{
  "email": "{{tutor_email}}"
}
```

### 2.2 Verify Tutor OTP
```http
POST {{base_url}}/api/tutor/verify-otp
Content-Type: application/json

{
  "email": "{{tutor_email}}",
  "otp": "123456"
}
```

### 2.3 Register Tutor
```http
POST {{base_url}}/api/tutor/register
Content-Type: application/json

{
  "name": "Dr. Jane Smith",
  "email": "{{tutor_email}}",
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
**Action:** Copy the `accessToken` and set it as `{{tutor_token}}` in your environment

### 2.4 Tutor Login
```http
POST {{base_url}}/api/tutor/login
Content-Type: application/json

{
  "email": "{{tutor_email}}",
  "password": "SecurePass123!"
}
```

### 2.5 Get Tutor Profile (Protected)
```http
GET {{base_url}}/api/tutor/profile
Authorization: Bearer {{tutor_token}}
```

### 2.6 Update Tutor Profile (Protected)
```http
PUT {{base_url}}/api/tutor/profile
Authorization: Bearer {{tutor_token}}
Content-Type: application/json

{
  "bio": "Updated bio with more experience",
  "specialization": ["JavaScript", "React", "Node.js", "Python"],
  "experience": 12,
  "hourlyRate": 60
}
```

### 2.7 Get Tutor Dashboard (Protected)
```http
GET {{base_url}}/api/tutor/dashboard
Authorization: Bearer {{tutor_token}}
```

---

## 📚 3. Course Management Testing

### 3.1 Get All Courses (Public)
```http
GET {{base_url}}/api/courses?page=1&limit=10&category=programming&level=beginner
```

### 3.2 Create Course (Tutor Protected)
```http
POST {{base_url}}/api/courses/tutor/create
Authorization: Bearer {{tutor_token}}
Content-Type: application/json

{
  "title": "Complete JavaScript Course",
  "description": "Learn JavaScript from scratch to advanced level with hands-on projects and real-world examples",
  "shortDescription": "Master JavaScript programming from basics to advanced",
  "thumbnail": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/course-thumbnail.jpg",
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
  "prerequisites": ["Basic HTML knowledge", "Basic CSS knowledge"],
  "learningOutcomes": [
    "Master JavaScript fundamentals",
    "Build real-world projects",
    "Understand modern ES6+ features",
    "Learn async programming"
  ],
  "tags": ["javascript", "programming", "web-development", "frontend"],
  "language": "English"
}
```
**Action:** Copy the course `id` from response and set it as `{{course_id}}` in your environment

### 3.3 Get Course by ID (Public)
```http
GET {{base_url}}/api/courses/{{course_id}}
```

### 3.4 Update Course (Tutor Protected)
```http
PUT {{base_url}}/api/courses/tutor/{{course_id}}
Authorization: Bearer {{tutor_token}}
Content-Type: application/json

{
  "title": "Complete JavaScript Course - Updated",
  "description": "Updated description with more details"
}
```

### 3.5 Add Lesson to Course (Tutor Protected)
```http
POST {{base_url}}/api/courses/tutor/{{course_id}}/lessons
Authorization: Bearer {{tutor_token}}
Content-Type: application/json

{
  "lesson": {
    "title": "Introduction to Variables",
    "description": "Learn about JavaScript variables and data types",
    "type": "video",
    "content": {
      "video": {
        "url": "https://res.cloudinary.com/your-cloud/video/upload/v1234567890/lesson1.mp4",
        "duration": 600,
        "thumbnail": "https://res.cloudinary.com/your-cloud/image/upload/v1234567890/lesson1-thumb.jpg"
      }
    },
    "duration": 10,
    "order": 1,
    "isPreview": true,
    "isPublished": true,
    "resources": [
      {
        "name": "Variables Cheat Sheet",
        "url": "https://res.cloudinary.com/your-cloud/raw/upload/v1234567890/variables-cheatsheet.pdf",
        "type": "pdf"
      }
    ]
  }
}
```

### 3.6 Publish Course (Tutor Protected)
```http
PUT {{base_url}}/api/courses/tutor/{{course_id}}/publish
Authorization: Bearer {{tutor_token}}
```

### 3.7 Enroll in Course (User Protected)
```http
POST {{base_url}}/api/courses/{{course_id}}/enroll
Authorization: Bearer {{user_token}}
```

### 3.8 Add Course Review (User Protected)
```http
POST {{base_url}}/api/courses/{{course_id}}/review
Authorization: Bearer {{user_token}}
Content-Type: application/json

{
  "rating": 5,
  "comment": "Excellent course! Very well explained and easy to follow."
}
```

### 3.9 Get User's Enrolled Courses (User Protected)
```http
GET {{base_url}}/api/courses/user/enrolled
Authorization: Bearer {{user_token}}
```

### 3.10 Get Tutor's Courses (Tutor Protected)
```http
GET {{base_url}}/api/courses/tutor/my-courses
Authorization: Bearer {{tutor_token}}
```

---

## 📤 4. File Upload Testing

### 4.1 Upload Profile Picture (User)
```http
POST {{base_url}}/api/upload/profile-picture
Authorization: Bearer {{user_token}}
Content-Type: multipart/form-data

Form Data:
- profilePicture: [Select image file]
```

### 4.2 Upload Tutor Profile Picture
```http
POST {{base_url}}/api/upload/tutor/profile-picture
Authorization: Bearer {{tutor_token}}
Content-Type: multipart/form-data

Form Data:
- profilePicture: [Select image file]
```

### 4.3 Upload Course Thumbnail
```http
POST {{base_url}}/api/upload/course-thumbnail
Authorization: Bearer {{tutor_token}}
Content-Type: multipart/form-data

Form Data:
- thumbnail: [Select image file]
```

### 4.4 Upload Video
```http
POST {{base_url}}/api/upload/video
Authorization: Bearer {{tutor_token}}
Content-Type: multipart/form-data

Form Data:
- video: [Select video file]
```

### 4.5 Upload Document
```http
POST {{base_url}}/api/upload/document
Authorization: Bearer {{tutor_token}}
Content-Type: multipart/form-data

Form Data:
- document: [Select document file]
```

---

## 🧪 5. Error Testing

### 5.1 Test Invalid Token
```http
GET {{base_url}}/api/auth/profile
Authorization: Bearer invalid_token
```
**Expected:** 401 Unauthorized

### 5.2 Test Missing Token
```http
GET {{base_url}}/api/auth/profile
```
**Expected:** 401 Unauthorized

### 5.3 Test Invalid Course ID
```http
GET {{base_url}}/api/courses/invalid_id
```
**Expected:** 404 Not Found

### 5.4 Test Unauthorized Course Update
```http
PUT {{base_url}}/api/courses/tutor/{{course_id}}
Authorization: Bearer {{user_token}}
Content-Type: application/json

{
  "title": "Hacked Title"
}
```
**Expected:** 401 Unauthorized

---

## 📊 6. Advanced Testing Scenarios

### 6.1 Search Courses
```http
GET {{base_url}}/api/courses?search=javascript&category=programming&level=beginner&minPrice=0&maxPrice=100
```

### 6.2 Filter Courses by Rating
```http
GET {{base_url}}/api/courses?sortBy=rating.average&sortOrder=desc
```

### 6.3 Get Featured Courses
```http
GET {{base_url}}/api/courses?isFeatured=true
```

### 6.4 Test Pagination
```http
GET {{base_url}}/api/courses?page=2&limit=5
```

---

## 🔧 7. Postman Collection Setup

### Create Collection
1. Click **New** → **Collection**
2. Name: `EduGenius API Tests`
3. Add the environment: `EduGenius Local`

### Organize Requests
Create folders:
- `1. Health Check`
- `2. User Auth`
- `3. Tutor Auth`
- `4. Course Management`
- `5. File Uploads`
- `6. Error Testing`

### Add Tests to Requests
For each request, add these tests in the **Tests** tab:

```javascript
// Test response status
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Test response structure
pm.test("Response has success field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('success');
});

// Auto-save tokens
if (pm.response.json().data && pm.response.json().data.accessToken) {
    pm.environment.set("user_token", pm.response.json().data.accessToken);
}
```

---

## 🚨 Common Issues & Solutions

### Issue 1: Server Not Running
**Solution:** Make sure MongoDB and Redis are running, then start the server:
```bash
cd backend
npm run dev
```

### Issue 2: OTP Not Received
**Solution:** Check your email spam folder or use a test email service

### Issue 3: File Upload Fails
**Solution:** 
- Check file size (max 100MB for videos, 5MB for images)
- Ensure correct file format
- Verify Cloudinary credentials

### Issue 4: Token Expired
**Solution:** Re-login to get a new token

### Issue 5: CORS Errors
**Solution:** Make sure the server is running on the correct port and CORS is configured

---

## 📈 Performance Testing

### Load Testing with Postman
1. Create a collection with multiple requests
2. Go to **Collection** → **Run**
3. Set iterations to 10-50
4. Monitor response times

### Memory Testing
- Upload large files (close to size limits)
- Create multiple courses
- Test with many concurrent requests

---

## ✅ Testing Checklist

- [ ] Health check endpoint works
- [ ] User registration flow works
- [ ] Tutor registration flow works
- [ ] Course creation works
- [ ] File uploads work
- [ ] Authentication works
- [ ] Error handling works
- [ ] Pagination works
- [ ] Search and filtering work
- [ ] All protected routes require authentication

---

**Happy Testing! 🎉**

Remember to:
1. **Save your environment variables** after each successful request
2. **Check the console** for any server errors
3. **Test both success and error scenarios**
4. **Verify file uploads** in your Cloudinary dashboard
5. **Check the database** to ensure data is being saved correctly
