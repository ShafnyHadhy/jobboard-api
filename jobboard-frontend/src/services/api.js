import axios from 'axios';

const api = axios.create({
    baseURL: 'https://api.shafnyhadhy.me/api',
});

// Automatically add the auth token to requests if it exists
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;