import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: Role[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
    const { user, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (user && !user.onboardingCompleted && !location.pathname.startsWith('/onboarding') && !location.pathname.startsWith('/admin') && !location.pathname.startsWith('/super-admin')) {
        return <Navigate to="/onboarding/role-selection" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to appropriate dashboard if unauthorized
        const target = user.role === 'super_admin' ? '/super-admin' : (user.role === 'admin' ? '/admin' : '/dashboard');
        return <Navigate to={target} replace />;
    }

    return <>{children}</>;
};
