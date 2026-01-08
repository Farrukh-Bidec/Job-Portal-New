import React from 'react';
import { Navbar } from './Navbar';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { LayoutDashboard, Briefcase, Users, FileText, UserCircle } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    // Admin Sidebar Navigation
    const AdminSidebar = () => (
        <div className="w-64 bg-white shadow-lg min-h-[calc(100vh-4rem)] p-4 hidden md:block">
            <div className="space-y-2">
                <Link
                    to="/admin"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/admin') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <LayoutDashboard className="h-5 w-5 mr-3" />
                    Dashboard
                </Link>
                <Link
                    to="/admin/jobs"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/admin/jobs') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <Briefcase className="h-5 w-5 mr-3" />
                    Manage Jobs
                </Link>
                <Link
                    to="/admin/users"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/admin/users') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <Users className="h-5 w-5 mr-3" />
                    Users & Apps
                </Link>
            </div>
        </div>
    );

    // User Sidebar Navigation (or just horizontal tabs for user, but sidebar is requested 'separate layouts')
    // We'll keep user layout simpler, maybe just top nav or a simpler sidebar.
    // Let's use a sidebar for consistency with the request for "Dashboards".

    const UserSidebar = () => (
        <div className="w-64 bg-white shadow-lg min-h-[calc(100vh-4rem)] p-4 hidden md:block">
            <div className="space-y-2">
                <Link
                    to="/dashboard"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/dashboard') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <LayoutDashboard className="h-5 w-5 mr-3" />
                    Overview
                </Link>
                <Link
                    to="/jobs"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/jobs') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <Briefcase className="h-5 w-5 mr-3" />
                    Find Jobs
                </Link>
                <Link
                    to="/applications"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/applications') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <FileText className="h-5 w-5 mr-3" />
                    My Applications
                </Link>
                <Link
                    to="/profile"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/profile') ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <UserCircle className="h-5 w-5 mr-3" />
                    My Profile
                </Link>
            </div>
        </div>
    );

    const SuperAdminSidebar = () => (
        <div className="w-64 bg-white shadow-lg min-h-[calc(100vh-4rem)] p-4 hidden md:block">
            <div className="space-y-2">
                <Link
                    to="/super-admin"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/super-admin') ? "bg-indigo-50 text-indigo-700 font-bold" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <LayoutDashboard className="h-5 w-5 mr-3" />
                    Platform Overview
                </Link>
                <Link
                    to="/super-admin/users"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/super-admin/users') ? "bg-indigo-50 text-indigo-700 font-bold" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <Users className="h-5 w-5 mr-3" />
                    Users & Companies
                </Link>
                <Link
                    to="/super-admin/applications"
                    className={clsx(
                        "flex items-center p-3 rounded-lg transition-colors",
                        isActive('/super-admin/applications') ? "bg-indigo-50 text-indigo-700 font-bold" : "text-gray-600 hover:bg-gray-50"
                    )}
                >
                    <FileText className="h-5 w-5 mr-3" />
                    Global Applications
                </Link>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="flex max-w-7xl mx-auto">
                {user?.role === 'super_admin' && <SuperAdminSidebar />}
                {user?.role === 'admin' && <AdminSidebar />}
                {user?.role === 'user' && <UserSidebar />}
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};
