import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockApi } from '../../services/mockApi';
import type { Application, User } from '../../types';
import { Check, X } from 'lucide-react';
import { getStorageData, STORAGE_KEYS } from '../../utils/storage';
import { useToast } from '../../context/ToastContext';

interface EnrichedApplication extends Application {
    jobTitle: string;
    userName: string;
    userEmail: string;
}

const ApplicationsManager: React.FC = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const [applications, setApplications] = useState<EnrichedApplication[]>([]);

    useEffect(() => {
        loadApplications();
    }, [user]);

    const loadApplications = () => {
        const allApps = MockApi.applications.getAll();
        const allJobs = MockApi.jobs.getAll();
        const allUsers = getStorageData<User[]>(STORAGE_KEYS.USERS) || [];

        let filteredApps = allApps;

        // If Employer, only show apps for their company
        if (user?.role === 'admin' && user.companyDetails?.name) {
            const companyJobs = allJobs.filter(j => j.company === user.companyDetails?.name);
            const companyJobIds = companyJobs.map(j => j.id);
            filteredApps = allApps.filter(app => companyJobIds.includes(app.jobId));
        }

        const enriched = filteredApps.map(app => {
            const job = allJobs.find(j => j.id === app.jobId);
            const applicant = allUsers.find(u => u.id === app.userId);
            return {
                ...app,
                jobTitle: job?.title || 'Unknown Job',
                userName: applicant?.name || 'Unknown User',
                userEmail: applicant?.email || 'No Email'
            };
        });
        setApplications(enriched);
    };

    const handleStatusUpdate = (appId: string, status: 'Accepted' | 'Rejected') => {
        try {
            MockApi.applications.updateStatus(appId, status);
            showToast(`Application ${status.toLowerCase()} successfully`, 'success');
            loadApplications();
        } catch (error: any) {
            showToast(error.message || 'Failed to update application status', 'error');
        }
    };

    const StatusBadge = ({ status }: { status: string }) => {
        const colors = {
            Pending: 'bg-yellow-100 text-yellow-800',
            Accepted: 'bg-green-100 text-green-800',
            Rejected: 'bg-red-100 text-red-800'
        };
        return (
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${(colors as any)[status]}`}>
                {status}
            </span>
        );
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900">Manage Applications</h1>

            <div className="flex flex-col">
                <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                        <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Candidate</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Applied</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {applications.map((app) => (
                                        <tr key={app.id}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="ml-0">
                                                        <div className="text-sm font-medium text-gray-900">{app.userName}</div>
                                                        <div className="text-sm text-gray-500">{app.userEmail}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{app.jobTitle}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-500">{new Date(app.appliedDate).toLocaleDateString()}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <StatusBadge status={app.status} />
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                {app.status === 'Pending' && (
                                                    <div className="flex justify-end space-x-2">
                                                        <button
                                                            onClick={() => handleStatusUpdate(app.id, 'Accepted')}
                                                            className="text-green-600 hover:text-green-900" title="Accept"
                                                        >
                                                            <Check className="h-5 w-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusUpdate(app.id, 'Rejected')}
                                                            className="text-red-600 hover:text-red-900" title="Reject"
                                                        >
                                                            <X className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {applications.length === 0 && (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-4 text-center text-gray-500">No applications found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ApplicationsManager;
