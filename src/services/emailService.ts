export const EmailService = {
    sendOTP: async (email: string, otp: string) => {
        // In a real implementation, we would use emailjs-com here
        // For now, we simulate success and log the OTP
        console.log(`[EmailJS Simulation] Sending OTP ${otp} to ${email}`);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        return { success: true, message: 'OTP sent successfully' };
    }
};
