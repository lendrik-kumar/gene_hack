import dotenv from 'dotenv';

dotenv.config();

export const config = {
    // Database Configuration
    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/edugenius',
    
    // JWT Configuration
    JWT_SECRET: process.env.JWT_SECRET || 'your_super_secret_jwt_key_here_make_it_long_and_secure',
    JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'your_super_secret_refresh_key_here',
    JWT_REFRESH_EXPIRE: process.env.JWT_REFRESH_EXPIRE || '30d',
    
    // Server Configuration
    PORT: process.env.PORT || 8000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    
    // Email Configuration
    EMAIL_HOST: process.env.EMAIL_HOST || 'smtp.gmail.com',
    EMAIL_PORT: process.env.EMAIL_PORT || 587,
    EMAIL_USER: process.env.EMAIL_USER || 'your_email@gmail.com',
    EMAIL_PASS: process.env.EMAIL_PASS || 'your_app_password',
    EMAIL_FROM: process.env.EMAIL_FROM || 'noreply@edugenius.com',
    
    // Cloudinary Configuration
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || 'your_cloud_name',
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || 'your_api_key',
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || 'your_api_secret',
    
    // Redis Configuration
    REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
    
    // Frontend URL
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
    
    // OTP Configuration
    OTP_EXPIRE_TIME: parseInt(process.env.OTP_EXPIRE_TIME) || 10, // minutes
    MAX_OTP_ATTEMPTS: parseInt(process.env.MAX_OTP_ATTEMPTS) || 3
};

export default config;
