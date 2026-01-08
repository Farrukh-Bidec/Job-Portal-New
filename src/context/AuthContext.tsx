import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';
import { STORAGE_KEYS, getStorageData, setStorageData } from '../utils/storage';
import { MockApi } from '../services/mockApi';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (user: User) => void;
    logout: () => void;
    updateUser: (user: User) => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
    isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Initialize Mock DB
        MockApi.initialize();

        // Check for active session
        const storedUser = getStorageData<User>(STORAGE_KEYS.CURRENT_USER);
        if (storedUser) {
            setUser(storedUser);
        }
        setIsLoading(false);
    }, []);

    const login = (userData: User) => {
        if (userData.isBlocked) {
            throw new Error('Your account has been blocked. Please contact support.');
        }
        setUser(userData);
        setStorageData(STORAGE_KEYS.CURRENT_USER, userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    };

    // Helper to refresh user data (e.g. after verification)
    const refreshUser = () => {
        const stored = getStorageData<User>(STORAGE_KEYS.CURRENT_USER);
        if (stored) setUser(stored);
    };

    const updateUser = (updatedUser: User) => {
        MockApi.auth.updateProfile(updatedUser);
        setUser(updatedUser);
        setStorageData(STORAGE_KEYS.CURRENT_USER, updatedUser);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            login,
            logout,
            updateUser,
            isAuthenticated: !!user,
            isAdmin: user?.role === 'admin' || user?.role === 'super_admin',
            isSuperAdmin: user?.role === 'super_admin'
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
