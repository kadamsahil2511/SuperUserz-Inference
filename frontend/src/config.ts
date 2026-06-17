export const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

export const ENDPOINTS = {
    VIDEOS: `${API_BASE_URL}/api/videos`,
    RENDER: `${API_BASE_URL}/api/render`,
    AUTH: `${API_BASE_URL}/api/auth`,
};
