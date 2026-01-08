import React, { useMemo } from 'react';
import { SimpleBarChart } from '../../components/SimpleBarChart';
import { MockApi } from '../../services/mockApi';
import { TrendingUp, Users, Briefcase, FileText } from 'lucide-react';

const PlatformAnalytics = () => {
    // Determine stats from MockApi
    const stats = useMemo(() => {
        const users = MockApi.auth.getAllUsers();
        const jobs = MockApi.jobs.getAll();
        const applications = MockApi.applications.getAll();

        const employers = users.filter(u => u.role === 'admin').length;
        const jobSeekers = users.filter(u => u.role === 'user').length;

        return {
            totalUsers: users.length,
            employers,
            jobSeekers,
            activeJobs: jobs.filter(j => j.status === 'Open').length,
            totalApplications: applications.length,
            recentApplications: applications.slice(-5) // Just a visual mock
        };
    }, []);

    // Simulated data for charts
    const userGrowthData = [
        { label: 'Mon', value: 12 },
        { label: 'Tue', value: 19 },
        { label: 'Wed', value: 15 },
        { label: 'Thu', value: 25 },
        { label: 'Fri', value: 32 },
        { label: 'Sat', value: 28 },
        { label: 'Sun', value: 45 },
    ];

    const jobPerformanceData = [
        { label: 'Eng', value: 150 },
        { label: 'Design', value: 80 },
        { label: 'Mktg', value: 45 },
        { label: 'Sales', value: 90 },
        { label: 'Ops', value: 30 },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Platform Analytics</h1>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    label="Total Users"
                    value={stats.totalUsers}
                    subtext={`${stats.jobSeekers} Seekers, ${stats.employers} Employers`}
                    icon={<Users className="w-6 h-6 text-blue-600" />}
                    trend="+12% vs last week"
                />
                <StatCard
                    label="Active Jobs"
                    value={stats.activeJobs}
                    subtext="Across 150 categories"
                    icon={<Briefcase className="w-6 h-6 text-purple-600" />}
                    trend="+5% vs last week"
                />
                <StatCard
                    label="Total Applications"
                    value={stats.totalApplications}
                    subtext="Processing daily"
                    icon={<FileText className="w-6 h-6 text-green-600" />}
                    trend="+25% vs last week"
                />
                <StatCard
                    label="Growth Rate"
                    value="18%"
                    subtext="New signups rate"
                    icon={<TrendingUp className="w-6 h-6 text-orange-600" />}
                    trend="+2% vs last week"
                />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* User Growth Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">User Growth (Weekly)</h3>
                    <SimpleBarChart data={userGrowthData} color="blue" />
                </div>

                {/* Job Categories Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Job Applications by Category</h3>
                    <SimpleBarChart data={jobPerformanceData} color="purple" />
                </div>
            </div>
        </div>
    );
};

// Helper for stat cards
const StatCard = ({ label, value, subtext, icon, trend }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="text-sm font-medium text-gray-500">{label}</p>
                <div className="text-2xl font-bold text-gray-900 mt-1">{value}</div>
            </div>
            <div className="p-2 bg-gray-50 rounded-lg">
                {icon}
            </div>
        </div>
        <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">{subtext}</span>
            <span className="text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full text-xs">{trend}</span>
        </div>
    </div>
);

export default PlatformAnalytics;
