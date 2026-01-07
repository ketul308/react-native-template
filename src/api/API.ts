import axios from 'axios';

// Define base API URL
export const API = axios.create({
    baseURL: "https://dummyjson.com/",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Set token once after login
export const setAuthToken = (token: string) => {
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

// Clear token
export const clearAuthToken = () => {
    delete API.defaults.headers.common['Authorization'];
};