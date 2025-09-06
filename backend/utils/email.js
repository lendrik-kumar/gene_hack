import nodemailer from 'nodemailer';
import { config } from '../config/config.js';

// Create email transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: config.EMAIL_HOST,
        port: config.EMAIL_PORT,
        secure: false, // true for 465, false for other ports
        auth: {
            user: config.EMAIL_USER,
            pass: config.EMAIL_PASS,
        },
    });
};

// Send OTP email
export const sendOTPEmail = async (email, otp, name) => {
    try {
        const transporter = createTransporter();
        
        const mailOptions = {
            from: config.EMAIL_FROM,
            to: email,
            subject: 'EduGenius - Email Verification OTP',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0;">EduGenius</h1>
                        <p style="color: white; margin: 10px 0 0 0;">Your Learning Journey Starts Here</p>
                    </div>
                    <div style="padding: 30px; background: #f8f9fa;">
                        <h2 style="color: #333; margin-bottom: 20px;">Hello ${name}!</h2>
                        <p style="color: #666; line-height: 1.6;">
                            Thank you for signing up with EduGenius. To complete your registration, 
                            please use the following OTP to verify your email address:
                        </p>
                        <div style="background: #667eea; color: white; padding: 20px; text-align: center; margin: 30px 0; border-radius: 8px;">
                            <h1 style="margin: 0; font-size: 32px; letter-spacing: 5px;">${otp}</h1>
                        </div>
                        <p style="color: #666; line-height: 1.6;">
                            This OTP will expire in 10 minutes. If you didn't request this verification, 
                            please ignore this email.
                        </p>
                        <p style="color: #666; margin-top: 30px;">
                            Best regards,<br>
                            The EduGenius Team
                        </p>
                    </div>
                </div>
            `
        };

        const result = await transporter.sendMail(mailOptions);
        return result;
    } catch (error) {
        throw new Error(`Email sending failed: ${error.message}`);
    }
};

// Send welcome email
export const sendWelcomeEmail = async (email, name) => {
    try {
        const transporter = createTransporter();
        
        const mailOptions = {
            from: config.EMAIL_FROM,
            to: email,
            subject: 'Welcome to EduGenius! 🎉',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0;">Welcome to EduGenius!</h1>
                        <p style="color: white; margin: 10px 0 0 0;">Your Learning Journey Begins Now</p>
                    </div>
                    <div style="padding: 30px; background: #f8f9fa;">
                        <h2 style="color: #333; margin-bottom: 20px;">Hello ${name}! 👋</h2>
                        <p style="color: #666; line-height: 1.6;">
                            Congratulations! Your account has been successfully verified and you're now part of the EduGenius community.
                        </p>
                        <div style="background: #e8f5e8; border-left: 4px solid #4caf50; padding: 20px; margin: 20px 0;">
                            <h3 style="color: #2e7d32; margin: 0 0 10px 0;">What's Next?</h3>
                            <ul style="color: #666; margin: 0; padding-left: 20px;">
                                <li>Explore our wide range of courses</li>
                                <li>Set your learning goals</li>
                                <li>Connect with fellow learners</li>
                                <li>Start your first course today!</li>
                            </ul>
                        </div>
                        <div style="text-align: center; margin: 30px 0;">
                            <a href="${config.FRONTEND_URL}/dashboard" 
                               style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block;">
                                Get Started
                            </a>
                        </div>
                        <p style="color: #666; margin-top: 30px;">
                            Happy Learning!<br>
                            The EduGenius Team
                        </p>
                    </div>
                </div>
            `
        };

        const result = await transporter.sendMail(mailOptions);
        return result;
    } catch (error) {
        throw new Error(`Welcome email sending failed: ${error.message}`);
    }
};

// Send password reset email
export const sendPasswordResetEmail = async (email, resetToken, name) => {
    try {
        const transporter = createTransporter();
        const resetUrl = `${config.FRONTEND_URL}/reset-password?token=${resetToken}`;
        
        const mailOptions = {
            from: config.EMAIL_FROM,
            to: email,
            subject: 'EduGenius - Password Reset Request',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
                        <h1 style="color: white; margin: 0;">EduGenius</h1>
                        <p style="color: white; margin: 10px 0 0 0;">Password Reset Request</p>
                    </div>
                    <div style="padding: 30px; background: #f8f9fa;">
                        <h2 style="color: #333; margin-bottom: 20px;">Hello ${name}!</h2>
                        <p style="color: #666; line-height: 1.6;">
                            We received a request to reset your password. Click the button below to reset your password:
                        </p>
                        <div style="text-align: center; margin: 30px 0;">
                            <a href="${resetUrl}" 
                               style="background: #dc3545; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block;">
                                Reset Password
                            </a>
                        </div>
                        <p style="color: #666; line-height: 1.6;">
                            This link will expire in 1 hour. If you didn't request a password reset, 
                            please ignore this email and your password will remain unchanged.
                        </p>
                        <p style="color: #666; margin-top: 30px;">
                            Best regards,<br>
                            The EduGenius Team
                        </p>
                    </div>
                </div>
            `
        };

        const result = await transporter.sendMail(mailOptions);
        return result;
    } catch (error) {
        throw new Error(`Password reset email sending failed: ${error.message}`);
    }
};
