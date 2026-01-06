import React, { useEffect, useState } from 'react';
import { MockApi } from '../../services/mockApi';
import { Users, Briefcase, FileText } from 'lucide-react';
// import type { Job, User, Application } from '../../types';

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState({
        jobs: 0,
        users: 0,
        applications: 0
    });

    useEffect(() => {
        // Ideally we would have specific API calls for stats, but we can calculate from getAll
        const loadStats = () => {
            const allJobs = MockApi.jobs.getAll();
            const allApps = MockApi.applications.getAll();

            // Accessing users directly from storage since MockApi didn't expose it publically yet (only auth login/register)
            // I'll grab it from storage util which I can import.
            const storedUsers = localStorage.getItem('job_portal_users'); // access raw for now or better import getStorageData
            const allUsers = storedUsers ? JSON.parse(storedUsers) : [];

            setStats({
                jobs: allJobs.length,
                users: allUsers.length,
                applications: allApps.length
            });
        };

        loadStats();
    }, []);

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
            <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <StatCard title="Total Jobs" value={stats.jobs} icon={Briefcase} color="text-indigo-600" />
                <StatCard title="Total Users" value={stats.users} icon={Users} color="text-green-600" />
                <StatCard title="Total Applications" value={stats.applications} icon={FileText} color="text-yellow-600" />
            </div>

            {/* Recent Activity or Quick Actions could go here */}
            <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Welcome, Admin</h3>
                <div className="mt-2 max-w-xl text-sm text-gray-500">
                    <p>Select a section from the sidebar to manage jobs or view applications.</p>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;
