import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is logged in
        const checkAuth = async () => {
            try {
                // Here we could hit a /api/auth/me or similar, 
                // but for now let's just check localStorage as a fallback 
                // to simplify session handling if the backend lacks session mgmt.
                const storedUser = localStorage.getItem('smartstock_user');
                if (storedUser) {
                    const parsedUser = JSON.parse(storedUser);
                    // Force inject role based on email if missing (for transition)
                    if (!parsedUser.role) {
                        parsedUser.role = parsedUser.email.includes('admin') ? 'admin' : 'staff';
                    }
                    setUser(parsedUser);
                }
            } catch (err) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            // Attempt real login if backend is running, otherwise fallback to mock
            try {
                const res = await api.post('/auth/login', { email, password });
                const { user, token } = res.data.data;
                setUser(user);
                localStorage.setItem('smartstock_user', JSON.stringify(user));
                return { success: true };
            } catch (err) {
                if (!err.response) throw err; // Connection error, use mock
                return { success: false, message: err.response?.data?.message || 'Login failed' };
            }
        } catch (err) {
            // Mock fallback logic
            const isAdmin = email.includes('admin');
            const fakeUser = { id: 1, name: isAdmin ? 'Admin User' : 'Staff User', email, role: isAdmin ? 'admin' : 'staff' };
            setUser(fakeUser);
            localStorage.setItem('smartstock_user', JSON.stringify(fakeUser));
            return { success: true };
        }
    };

    const logout = async () => {
        try {
            // await api.post('/auth/logout');
            setUser(null);
            localStorage.removeItem('smartstock_user');
        } catch (err) {
            console.error('Logout error', err);
        }
    };

    const value = {
        user,
        login,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
