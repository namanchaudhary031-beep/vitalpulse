// API Configuration with fallback
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://vitalpulse.onrender.com';

export const getApiUrl = () => API_URL;

// Helper function to get auth headers
export const getAuthHeaders = () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const headers = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
};

// Helper function for authenticated fetch requests
export const authFetch = async (url, options = {}) => {
    const defaultOptions = {
        credentials: 'include',
        headers: getAuthHeaders(),
    };

    // Merge headers properly
    const mergedOptions = {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers,
        },
    };

    return fetch(url, mergedOptions);
};
