import crypto from 'crypto';

// Generate OTP
export const generateOTP = (length = 6) => {
    const digits = '0123456789';
    let otp = '';
    
    for (let i = 0; i < length; i++) {
        otp += digits[Math.floor(Math.random() * digits.length)];
    }
    
    return otp;
};

// Generate verification token
export const generateVerificationToken = () => {
    return crypto.randomBytes(32).toString('hex');
};

// Generate reset password token
export const generateResetToken = () => {
    return crypto.randomBytes(32).toString('hex');
};

// Hash token for storage
export const hashToken = (token) => {
    return crypto.createHash('sha256').update(token).digest('hex');
};

// Verify OTP
export const verifyOTP = (inputOTP, storedOTP) => {
    return inputOTP === storedOTP;
};

// Check if OTP is expired
export const isOTPExpired = (createdAt, expireTimeInMinutes = 10) => {
    const now = new Date();
    const otpTime = new Date(createdAt);
    const diffInMinutes = (now - otpTime) / (1000 * 60);
    
    return diffInMinutes > expireTimeInMinutes;
};
