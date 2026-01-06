import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { MockApi } from '../../services/mockApi';
import type { Application } from '../../types';
import { Briefcase, CheckCircle, Clock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const UserDashboard: React.FC = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        applied: 0,
        accepted: 0,
        rejected: 0,
        pending: 0
    });
    const [recentApps, setRecentApps] = useState<(Application & { jobTitle: string })[]>([]);

    useEffect(() => {
        if (user) {
            const apps = MockApi.applications.getByUser(user.id);
            const jobs = MockApi.jobs.getAll();

            setStats({
                applied: apps.length,
                accepted: apps.filter(a => a.status === 'Accepted').length,
                rejected: apps.filter(a => a.status === 'Rejected').length,
                pending: apps.filter(a => a.status === 'Pending').length
            });

            // Get 3 recent applications
            const recent = apps.slice(-3).map(app => ({
                ...app,
                jobTitle: jobs.find(j => j.id === app.jobId)?.title || 'Unknown Job'
            }));
            setRecentApps(recent);
        }
    }, [user]);

    const StatCard = ({ title, value, icon: Icon, color }: any) => (
        <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <Icon className={`h-6 w-6 ${color}`} aria-hidden="true" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                        <dl>
                            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
                            <dd>
                                <div className="text-lg font-medium text-gray-900">{value}</div>
                            </dd>
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900">Welcomeback, {user?.name}</h1>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Applied" value={stats.applied} icon={Briefcase} color="text-indigo-600" />
                <StatCard title="Pending" value={stats.pending} icon={Clock} color="text-yellow-600" />
                <StatCard title="Accepted" value={stats.accepted} icon={CheckCircle} color="text-green-600" />
                <StatCard title="Rejected" value={stats.rejected} icon={XCircle} color="text-red-600" />
            </div>

            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Applications</h3>
                    <Link to="/applications" className="text-indigo-600 hover:text-indigo-900 text-sm">View all</Link>
                </div>
                <div className="border-t border-gray-200">
                    <ul className="divide-y divide-gray-200">
                        {recentApps.map((app) => (
                            <li key={app.id} className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-indigo-600 truncate">{app.jobTitle}</p>
                                    <div className="ml-2 flex-shrink-0 flex">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                     ${app.status === 'Accepted' ? 'bg-green-100 text-green-800' :
                                                app.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {app.status}
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-2 sm:flex sm:justify-between">
                                    <div className="sm:flex">
                                        <p className="flex items-center text-sm text-gray-500">
                                            Applied on {new Date(app.appliedDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                        {recentApps.length === 0 && (
                            <li className="px-4 py-4 text-center text-gray-500 text-sm">You haven't applied to any jobs yet.</li>
                        )}
                    </ul>
                </div>
            </div>

            <div className="flex justify-center mt-4">
                <Link to="/jobs" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
                    Find New Jobs
                </Link>
            </div>
        </div>
    );
};
export default UserDashboard;
