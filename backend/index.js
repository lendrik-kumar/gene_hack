import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/database.js';
import { config } from './config/config.js';
import authRoutes from './routes/auth_routes.js';
import tutorAuthRoutes from './routes/tutor_auth_routes.js';
import courseRoutes from './routes/course_routes.js';
import uploadRoutes from './routes/upload_routes.js';

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors({
    origin: config.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}));

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check route
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'EduGenius API is running',
        timestamp: new Date().toISOString()
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tutor', tutorAuthRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/upload', uploadRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal server error',
        ...(config.NODE_ENV === 'development' && { stack: err.stack })
    });
});

// Start server
const PORT = config.PORT;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port: ${PORT}`);
    console.log(`📚 EduGenius API is ready!`);
    console.log(`🌍 Environment: ${config.NODE_ENV}`);
});