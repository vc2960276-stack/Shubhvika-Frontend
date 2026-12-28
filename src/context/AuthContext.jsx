
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

// ================= AUTH PROVIDER =================

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // ================= CHECK AUTHENTICATION =================

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('se_token');

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get('/auth/me');
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem('se_token');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    // ================= LOGIN =================

    const login = async (credentials) => {
        const { data } = await api.post(
            '/auth/login',
            credentials
        );

        localStorage.setItem('se_token', data.token);
        setUser(data.user);

        return data.user;
    };

    // ================= REGISTER =================

    const register = async (payload) => {
        const { data } = await api.post(
            '/auth/register',
            payload
        );

        localStorage.setItem('se_token', data.token);
        setUser(data.user);

        return data.user;
    };

    // ================= LOGOUT =================

    const logout = () => {
        localStorage.removeItem('se_token');
        setUser(null);
    };

    // ================= CONTEXT VALUE =================

    const value = {
        user,
        loading,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// ================= CUSTOM AUTH HOOK =================

export const useAuth = () => useContext(AuthContext);
