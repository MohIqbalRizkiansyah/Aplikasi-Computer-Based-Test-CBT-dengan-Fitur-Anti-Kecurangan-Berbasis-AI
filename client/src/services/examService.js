// Koneksi ke Backend - Exam Service
import api from './api';

export const getExamsFn = async () => {
    // Implement get exams call
    const response = await api.get('/exam');
    return response.data;
};
