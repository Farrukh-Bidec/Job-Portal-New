import React from 'react';
import PlatformAnalytics from './PlatformAnalytics';

const SuperAdminDashboard = () => {
    return (
        <div className="p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Welcome back, Super Admin</h1>
                <p className="text-gray-500 mt-2">Here's what's happening across your platform today.</p>
                <div className="mt-4 p-2 bg-yellow-50 text-yellow-700 text-xs rounded border border-yellow-100">
                    System component rendering test: Active
                </div>
            </div>

            <PlatformAnalytics />
        </div>
    );
};

export default SuperAdminDashboard;
