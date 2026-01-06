import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockApi } from '../../services/mockApi';
import type { User } from '../../types';
import { Save } from 'lucide-react';

const UserProfile: React.FC = () => {
    const { user, login } = useAuth();
    const [formData, setFormData] = useState<Partial<User>>({});
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            setFormData(user);
        }
    }, [user]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (user) {
            try {
                // We need to implement updateProfile in MockApi or just update storage manually here.
                // MockApi.auth.updateProfile was defined in my plan/code!
                const updated = MockApi.auth.updateProfile({ ...user, ...formData });
                login(updated); // Update context
                setMessage({ type: 'success', text: 'Profile updated successfully!' });
            } catch (err: any) {
                setMessage({ type: 'error', text: 'Failed to update profile.' });
            }
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const skills = e.target.value.split(',').map(s => s.trim());
        setFormData({ ...formData, skills });
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
                <div className="md:grid md:grid-cols-3 md:gap-6">
                    <div className="md:col-span-1">
                        <h3 className="text-lg font-medium leading-6 text-gray-900">Profile</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Updates to your information will be visible to employers.
                        </p>
                    </div>
                    <div className="mt-5 md:mt-0 md:col-span-2">
                        {message.text && (
                            <div className={`p-4 mb-4 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                {message.text}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-6 gap-6">
                                <div className="col-span-6 sm:col-span-4">
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        type="text" name="name" id="name"
                                        value={formData.name || ''} onChange={handleChange}
                                        className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                                    />
                                </div>

                                <div className="col-span-6 sm:col-span-4">
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                                    <input
                                        type="email" name="email" id="email"
                                        value={formData.email || ''} disabled readOnly
                                        className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md bg-gray-50 border p-2 cursor-not-allowed"
                                    />
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                    <input
                                        type="text" name="phone" id="phone"
                                        value={formData.phone || ''} onChange={handleChange}
                                        className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                                    />
                                </div>

                                <div className="col-span-6 sm:col-span-3">
                                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                                    <input
                                        type="text" name="location" id="location"
                                        value={formData.location || ''} onChange={handleChange}
                                        className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                                    />
                                </div>

                                <div className="col-span-6">
                                    <label htmlFor="skills" className="block text-sm font-medium text-gray-700">Skills (comma separated)</label>
                                    <input
                                        type="text" name="skills" id="skills"
                                        value={formData.skills?.join(', ') || ''} onChange={handleSkillsChange}
                                        placeholder="React, TypeScript, Node.js"
                                        className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                                    />
                                </div>

                                <div className="col-span-6">
                                    <label htmlFor="experience" className="block text-sm font-medium text-gray-700">Experience Summary</label>
                                    <textarea
                                        name="experience" id="experience" rows={3}
                                        value={formData.experience || ''} onChange={handleChange}
                                        className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                                    />
                                </div>

                                <div className="col-span-6">
                                    <label htmlFor="education" className="block text-sm font-medium text-gray-700">Education</label>
                                    <textarea
                                        name="education" id="education" rows={2}
                                        value={formData.education || ''} onChange={handleChange}
                                        className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                                    />
                                </div>
                            </div>

                            <div className="px-4 py-3 bg-gray-50 text-right sm:px-6 mt-6 -mx-6 -mb-6 rounded-b-lg">
                                <button
                                    type="submit"
                                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                    <Save className="h-4 w-4 mr-2" />
                                    Save Profile
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default UserProfile;
