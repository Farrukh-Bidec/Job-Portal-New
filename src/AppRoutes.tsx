import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

// Lazy loading components
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const JobManager = React.lazy(() => import('./pages/admin/JobManager'));
const ApplicationsManager = React.lazy(() => import('./pages/admin/ApplicationsManager'));

const UserDashboard = React.lazy(() => import('./pages/user/UserDashboard'));
const JobBoard = React.lazy(() => import('./pages/user/JobBoard'));
const JobDetail = React.lazy(() => import('./pages/user/JobDetail'));
const UserProfile = React.lazy(() => import('./pages/user/UserProfile'));
const UserApplications = React.lazy(() => import('./pages/user/UserApplications'));

const RoleSelection = React.lazy(() => import('./pages/onboarding/RoleSelection'));
const EmployerVerification = React.lazy(() => import('./pages/onboarding/EmployerVerification'));

import SuperAdminDashboard from './pages/super-admin/SuperAdminDashboard';
import UserManagement from './pages/super-admin/UserManagement';

// Loading fallback
const PageLoader = () => (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
);

export const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <React.Suspense fallback={<PageLoader />}>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={!user ? <Login /> : (
                    !user.onboardingCompleted ? <Navigate to="/onboarding/role-selection" replace /> :
                        <Navigate to={user.role === 'super_admin' ? '/super-admin' : (user.role === 'admin' ? '/admin' : '/dashboard')} replace />
                )} />
                <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/onboarding/role-selection" replace />} />

                {/* Onboarding Routes */}
                <Route path="/onboarding/role-selection" element={
                    <ProtectedRoute allowedRoles={['user', 'admin', 'super_admin']}>
                        <RoleSelection />
                    </ProtectedRoute>
                } />
                <Route path="/onboarding/employer-verification" element={
                    <ProtectedRoute allowedRoles={['user', 'admin']}>
                        <EmployerVerification />
                    </ProtectedRoute>
                } />

                <Route path="/super-admin" element={
                    <ProtectedRoute allowedRoles={['super_admin']}>
                        <Layout>
                            <SuperAdminDashboard />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/super-admin/users" element={
                    <ProtectedRoute allowedRoles={['super_admin']}>
                        <Layout>
                            <UserManagement />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/super-admin/applications" element={
                    <ProtectedRoute allowedRoles={['super_admin']}>
                        <Layout>
                            <ApplicationsManager />
                        </Layout>
                    </ProtectedRoute>
                } />

                {/* Admin Routes */}
                <Route path="/admin" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <Layout>
                            <AdminDashboard />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/admin/jobs" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <Layout>
                            <JobManager />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/admin/users" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <Layout>
                            <ApplicationsManager />
                        </Layout>
                    </ProtectedRoute>
                } />

                {/* User Routes */}
                <Route path="/dashboard" element={
                    <ProtectedRoute allowedRoles={['user']}>
                        <Layout>
                            <UserDashboard />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/jobs" element={
                    <ProtectedRoute allowedRoles={['user']}>
                        <Layout>
                            <JobBoard />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/jobs/:id" element={
                    <ProtectedRoute allowedRoles={['user']}>
                        <Layout>
                            <JobDetail />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/applications" element={
                    <ProtectedRoute allowedRoles={['user']}>
                        <Layout>
                            <UserApplications />
                        </Layout>
                    </ProtectedRoute>
                } />
                <Route path="/profile" element={
                    <ProtectedRoute allowedRoles={['user']}>
                        <Layout>
                            <UserProfile />
                        </Layout>
                    </ProtectedRoute>
                } />

                {/* Default Redirect */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </React.Suspense >
    );
};
