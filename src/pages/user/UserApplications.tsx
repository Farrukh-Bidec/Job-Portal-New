import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockApi } from '../../services/mockApi';
import type { Application, Job } from '../../types';
import { Link } from 'react-router-dom';
import { Calendar, Building, MapPin } from 'lucide-react';

interface EnrichedApplication extends Application {
    job: Job | undefined;
}

const UserApplications: React.FC = () => {
    const { user } = useAuth();
    const [applications, setApplications] = useState<EnrichedApplication[]>([]);

    useEffect(() => {
        if (user) {
            const userApps = MockApi.applications.getByUser(user.id);
            const allJobs = MockApi.jobs.getAll();

            const enriched = userApps.map(app => ({
                ...app,
                job: allJobs.find(j => j.id === app.jobId)
            }));
            setApplications(enriched);
        }
    }, [user]);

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
            <h1 className="text-2xl font-semibold text-gray-900">My Applications</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {applications.map((app) => (
                        <li key={app.id}>
                            <Link to={`/jobs/${app.jobId}`} className="block hover:bg-gray-50">
                                <div className="px-4 py-4 sm:px-6">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium text-indigo-600 truncate">
                                            {app.job?.title || 'Unknown Job'}
                                        </p>
                                        <div className="ml-2 flex-shrink-0 flex">
                                            <StatusBadge status={app.status} />
                                        </div>
                                    </div>
                                    <div className="mt-2 sm:flex sm:justify-between">
                                        <div className="sm:flex">
                                            <p className="flex items-center text-sm text-gray-500">
                                                <Building className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                                {app.job?.company}
                                            </p>
                                            <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                                <MapPin className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                                {app.job?.location}
                                            </p>
                                        </div>
                                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                            <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                            <p>
                                                Applied on {new Date(app.appliedDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </li>
                    ))}
                    {applications.length === 0 && (
                        <div className="p-10 text-center text-gray-500">
                            You haven't applied to any jobs yet. <Link to="/jobs" className="text-indigo-600 hover:underline">Find jobs now!</Link>
                        </div>
                    )}
                </ul>
            </div>
        </div>
    );
};
export default UserApplications;
