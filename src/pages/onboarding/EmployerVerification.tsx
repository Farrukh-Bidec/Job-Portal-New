import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { EmailService } from '../../services/emailService';
import { useToast } from '../../context/ToastContext';
import { Building2, Mail, ArrowRight, CheckCircle } from 'lucide-react';

const EmployerVerification = () => {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const { showToast } = useToast();

    const [step, setStep] = useState<1 | 2>(1);
    const [loading, setLoading] = useState(false);

    const [companyData, setCompanyData] = useState({
        name: '',
        description: '',
        website: '',
        verifyEmail: '',
    });

    const [otp, setOtp] = useState('');
    const [sentOtp, setSentOtp] = useState('');

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
        setSentOtp(generatedOtp);

        try {
            await EmailService.sendOTP(companyData.verifyEmail, generatedOtp);
            showToast('Verification code sent to your email!', 'success');
            setStep(2);
        } catch (error) {
            showToast('Failed to send OTP. Please try again.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (otp === sentOtp) {
            setLoading(true);
            setTimeout(() => {
                if (user) {
                    updateUser({
                        ...user,
                        role: 'admin',
                        onboardingCompleted: true,
                        companyDetails: {
                            ...companyData,
                            isVerified: true
                        }
                    });
                }
                showToast('Onboarding complete! Welcome, Employer.', 'success');
                navigate('/admin');
            }, 1000);
        } else {
            showToast('Invalid OTP. Please try again.', 'error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Building2 className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">Employer Verification</h2>
                    <p className="text-gray-500 mt-2">
                        {step === 1 ? 'Tell us about your company' : 'Verify your email address'}
                    </p>
                </div>

                {step === 1 ? (
                    <form onSubmit={handleSendOTP} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                            <input
                                required
                                type="text"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={companyData.name}
                                onChange={e => setCompanyData({ ...companyData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Company Website</label>
                            <input
                                type="url"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={companyData.website}
                                onChange={e => setCompanyData({ ...companyData, website: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Work Email</label>
                            <input
                                required
                                type="email"
                                placeholder="name@company.com"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={companyData.verifyEmail}
                                onChange={e => setCompanyData({ ...companyData, verifyEmail: e.target.value })}
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                        >
                            {loading ? 'Sending...' : (
                                <>
                                    Verify Email <ArrowRight size={18} />
                                </>
                            )}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerify} className="space-y-6">
                        <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                            <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                            <div className="text-sm text-blue-800">
                                We sent a 6-digit code to <strong>{companyData.verifyEmail}</strong>.
                                <br />(Check your console for the simulated code)
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
                            <input
                                required
                                type="text"
                                maxLength={6}
                                className="w-full px-4 py-3 text-center text-2xl tracking-widest border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={otp}
                                onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                        >
                            {loading ? 'Verifying...' : (
                                <>
                                    Confirm & Finish <CheckCircle size={18} />
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full text-gray-500 text-sm hover:text-gray-700"
                        >
                            Back to Company Details
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default EmployerVerification;
