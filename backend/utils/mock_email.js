// Mock email service for testing without real email setup
export const sendOTPEmail = async (email, otp, name) => {
    try {
        console.log('📧 MOCK EMAIL SENT:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📬 To: ${email}`);
        console.log(`👤 Name: ${name}`);
        console.log(`🔢 OTP: ${otp}`);
        console.log(`⏰ Expires: 10 minutes`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        // Simulate email sending delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return { messageId: `mock-${Date.now()}` };
    } catch (error) {
        throw new Error(`Mock email failed: ${error.message}`);
    }
};

export const sendWelcomeEmail = async (email, name) => {
    try {
        console.log('🎉 MOCK WELCOME EMAIL SENT:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📬 To: ${email}`);
        console.log(`👤 Name: ${name}`);
        console.log(`📝 Message: Welcome to EduGenius!`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return { messageId: `mock-welcome-${Date.now()}` };
    } catch (error) {
        throw new Error(`Mock welcome email failed: ${error.message}`);
    }
};

export const sendPasswordResetEmail = async (email, resetToken, name) => {
    try {
        console.log('🔐 MOCK PASSWORD RESET EMAIL SENT:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`📬 To: ${email}`);
        console.log(`👤 Name: ${name}`);
        console.log(`🔗 Reset Token: ${resetToken}`);
        console.log(`⏰ Expires: 1 hour`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        return { messageId: `mock-reset-${Date.now()}` };
    } catch (error) {
        throw new Error(`Mock password reset email failed: ${error.message}`);
    }
};
