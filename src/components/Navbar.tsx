import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LogOut,
    Briefcase,
    LayoutDashboard,
    FileText,
    Users,
    Building2,
    ShieldAlert
} from 'lucide-react';

export const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const getNavLinks = () => {
        if (!user) return [];

        if (user.role === 'super_admin') {
            return [
                { label: 'Overview', path: '/super-admin', icon: LayoutDashboard },
                { label: 'Users & Companies', path: '/super-admin/users', icon: Users },
                { label: 'Global Applications', path: '/super-admin/applications', icon: FileText },
            ];
        }

        if (user.role === 'admin') {
            return [
                { label: 'Context', path: '/admin', icon: LayoutDashboard },
                { label: 'Manage Jobs', path: '/admin/jobs', icon: Briefcase },
                { label: 'Applications', path: '/admin/users', icon: FileText },
            ];
        }

        // Job Seeker
        return [
            { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
            { label: 'Find Jobs', path: '/jobs', icon: Briefcase },
            { label: 'My Applications', path: '/applications', icon: FileText },
            { label: 'Profile', path: '/profile', icon: Users },
        ];
    };

    const navLinks = getNavLinks();

    return (
        <nav className="bg-white shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="bg-indigo-600 p-1.5 rounded-lg">
                                <Briefcase className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                                JobPortal AI
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-1">
                        {user && navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === link.path
                                    ? 'bg-indigo-50 text-indigo-700 shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <link.icon className="w-4 h-4" />
                                <span>{link.label}</span>
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <div className="hidden md:block text-right">
                                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                    <div className="text-xs text-gray-500 capitalize">{user.role?.replace('_', ' ')}</div>
                                </div>
                                <button
                                    onClick={logout}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Logout"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium px-3 py-2 text-sm">Login</Link>
                                <Link to="/signup" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};
