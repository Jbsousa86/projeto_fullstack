import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://localhost:3001',
});

api.interceptors.request.use((config) => {
    const userId = localStorage.getItem('@daily-diet:userId');
    if (userId) {
        config.headers['user-id'] = userId;
    }
    return config;
});
