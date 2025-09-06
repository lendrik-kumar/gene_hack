# EduGenius Backend API

A comprehensive authentication system for the EduGenius education platform built with Node.js, Express, and MongoDB.

## 🚀 Features

### User Authentication
- **User Registration** with email verification via OTP
- **User Login** with JWT tokens
- **Password Reset** with OTP verification
- **Profile Management** with Cloudinary image upload
- **Account Deactivation** (soft delete)
- **Refresh Token** mechanism

### Security Features
- **Password Hashing** with bcryptjs
- **JWT Authentication** with access and refresh tokens
- **OTP Verification** with Redis caching
- **Rate Limiting** for OTP requests
- **Input Validation** with express-validator
- **CORS Configuration** for secure cross-origin requests

### Database Schema
- **User Model** with comprehensive fields:
  - `name` - User's full name
  - `email` - Unique email address
  - `password` - Hashed password
  - `pp` - Profile picture (Cloudinary URL)
  - `courses` - Array of enrolled course IDs
  - `signedUp` - Registration status
  - `interestedIn` - Array of course category IDs
  - `isVerified` - Email verification status
  - `lastLogin` - Last login timestamp
  - `isActive` - Account status
  - `createdAt` & `updatedAt` - Timestamps

## 📁 Project Structure

```
backend/
├── config/
│   ├── config.js          # Environment configuration
│   └── database.js        # MongoDB connection
├── controllers/
│   └── user_auth_controller.js  # Authentication logic
├── middlewares/
│   ├── auth_middleware.js       # JWT authentication
│   ├── otp_verify.js           # OTP verification
│   └── validation.js           # Input validation
├── models/
│   └── user_model.js           # User schema
├── routes/
│   └── auth_routes.js          # API routes
├── utils/
│   ├── cloudinary.js           # Image upload
│   ├── email.js               # Email services
│   ├── jwt.js                 # JWT utilities
│   ├── otp.js                 # OTP generation
│   ├── password.js            # Password utilities
│   └── redis.js               # Redis connection
├── index.js                   # Main server file
└── package.json
```

## 🛠️ Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/edugenius
   
   # JWT
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   JWT_REFRESH_SECRET=your_refresh_secret_here
   JWT_REFRESH_EXPIRE=30d
   
   # Server
   PORT=5000
   NODE_ENV=development
   
   # Email (Gmail)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=noreply@edugenius.com
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   
   # Redis
   REDIS_URL=redis://localhost:6379
   
   # Frontend
   FRONTEND_URL=http://localhost:5173
   
   # OTP
   OTP_EXPIRE_TIME=10
   MAX_OTP_ATTEMPTS=3
   ```

3. **Start the Server**
   ```bash
   npm run dev
   ```

## 📚 API Endpoints

### Authentication Routes (`/api/auth`)

#### Public Routes
- `POST /send-otp` - Send registration OTP
- `POST /verify-otp` - Verify OTP
- `POST /register` - Register new user
- `POST /login` - User login
- `POST /send-reset-otp` - Send password reset OTP
- `POST /reset-password` - Reset password
- `POST /refresh-token` - Refresh access token

#### Protected Routes (Require Authentication)
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `PUT /profile-picture` - Upload profile picture
- `POST /logout` - User logout
- `DELETE /account` - Delete user account

### Request/Response Examples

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

#### 4. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

#### 5. Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <access_token>
```

## 🔐 Security Features

### Password Requirements
- Minimum 6 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### JWT Token Management
- **Access Token**: 7 days expiry
- **Refresh Token**: 30 days expiry
- **Secure Cookies**: HttpOnly, Secure, SameSite
- **Token Refresh**: Automatic token renewal

### Rate Limiting
- **OTP Requests**: Maximum 3 attempts per hour
- **Login Attempts**: Built-in protection
- **API Calls**: CORS and validation

### Data Validation
- **Email Format**: RFC compliant validation
- **Input Sanitization**: XSS protection
- **Schema Validation**: Mongoose validators
- **Error Handling**: Comprehensive error responses

## 🗄️ Database

### MongoDB Collections
- **users**: User accounts and profiles
- **courses**: Course information (future)
- **sessions**: User sessions (future)

### Indexes
- `email` - Unique index for fast lookups
- `createdAt` - For sorting and pagination

## 📧 Email Services

### Email Templates
- **OTP Verification**: Professional HTML template
- **Welcome Email**: Branded welcome message
- **Password Reset**: Secure reset instructions

### Email Configuration
- **SMTP**: Gmail SMTP server
- **HTML Templates**: Responsive design
- **Error Handling**: Graceful fallbacks

## 🖼️ Image Upload

### Cloudinary Integration
- **Automatic Optimization**: Quality and format
- **Secure Upload**: API key protection
- **CDN Delivery**: Fast global access
- **Transformations**: Resize, crop, filters

## 🚀 Deployment

### Environment Variables
Ensure all required environment variables are set in production.

### Database
- Use MongoDB Atlas for production
- Configure connection pooling
- Set up monitoring

### Redis
- Use Redis Cloud or AWS ElastiCache
- Configure persistence
- Set up monitoring

### Security
- Use HTTPS in production
- Set secure cookie flags
- Configure CORS properly
- Use environment-specific secrets

## 🧪 Testing

### Health Check
```http
GET /health
```

### Test User Registration Flow
1. Send OTP to email
2. Verify OTP
3. Register with user details
4. Login with credentials
5. Access protected routes

## 📝 Error Handling

All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ] // Validation errors
}
```

## 🔧 Development

### Scripts
- `npm run dev` - Start development server
- `npm test` - Run tests (future)
- `npm run build` - Build for production (future)

### Code Style
- ES6+ modules
- Async/await pattern
- Consistent error handling
- Comprehensive logging

## 📞 Support

For issues or questions:
1. Check the API documentation
2. Review error messages
3. Check server logs
4. Verify environment configuration

---

**EduGenius Backend API** - Empowering education through technology! 🎓
