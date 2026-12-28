
import axios from 'axios';

// ================= API BASE URL =================

const API_URL = import.meta.env.VITE_API_URL ||
    'http://localhost:5000/api';

// Remove trailing slash
const BASE_URL = API_URL.replace(/\/+$/, '');

// ================= AXIOS INSTANCE =================

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    timeout: 30000,
    headers: {
        Accept: 'application/json',
    },
});

// ================= REQUEST INTERCEPTOR =================

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('se_token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ================= RESPONSE INTERCEPTOR =================

api.interceptors.response.use(
    (response) => response,

    (error) => {
        console.error(
            'API Error:',
            error.response?.data || error.message
        );

        return Promise.reject(error);
    }
);

export default api;
