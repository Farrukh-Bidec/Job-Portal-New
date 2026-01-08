import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, UserSearch } from 'lucide-react';
import React from 'react';

const RoleSelection = () => {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();

    const handleSelection = (role: 'job_seeker' | 'employer') => {
        if (role === 'employer') {
            navigate('/onboarding/employer-verification');
        } else {
            // For job seeker, mark onboarding as done
            if (user) {
                updateUser({
                    ...user,
                    role: 'user',
                    onboardingCompleted: true
                });
            }
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Job Portal AI</h1>
                    <p className="text-xl text-gray-600">How would you like to use our platform today?</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Job Seeker Card */}
                    <div
                        onClick={() => handleSelection('job_seeker')}
                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-500 group"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Briefcase className="w-10 h-10 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">I want to Find a Job</h2>
                            <p className="text-gray-600">
                                Browse thousands of job openings, apply to top companies, and manage your career profile.
                            </p>
                            <button className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                Get Started
                            </button>
                        </div>
                    </div>

                    {/* Employer Card */}
                    <div
                        onClick={() => handleSelection('employer')}
                        className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-purple-500 group"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <UserSearch className="w-10 h-10 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">I want to Hire Talent</h2>
                            <p className="text-gray-600">
                                Post jobs, verify your company, manage applications, and find the perfect candidates.
                            </p>
                            <button className="mt-8 px-6 py-2 bg-purple-600 text-white rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                Hire Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoleSelection;
