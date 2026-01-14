// Koneksi ke Backend - Auth Service
import api from './api';

export const loginFn = async (credentials) => {
    // Implement login call
    const response = await api.post('/auth/login', credentials);
    return response.data;
};
