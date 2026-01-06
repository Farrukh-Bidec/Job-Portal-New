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
    isAuthenticated: boolean;
    isAdmin: boolean;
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
        setUser(userData);
        setStorageData(STORAGE_KEYS.CURRENT_USER, userData);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            login,
            logout,
            isAuthenticated: !!user,
            isAdmin: user?.role === 'admin'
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
