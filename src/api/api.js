import axios from "axios";

// const API_URL = "http://localhost:4000/api";
const API_URL = "https://reset-password-flow-node-backend.onrender.com/api";

export const signup = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/auth/signup`, userData);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message);
        } else {
            throw new Error("Network error. Please try again.");
        }
    }
};

export const login = async (userData) => {
    try {
        const response = await axios.post(`${API_URL}/auth/login`, userData);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message);
        } else {
            throw new Error("Network error. Please try again.");
        }
    }
};

export const sendOtp = async (email) => {
    try {
        const response = await axios.post(`${API_URL}/otp/send`, { email });
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) throw new Error(error.response.data.message);
        throw new Error("Network error. Please try again.");
    }
};

export const verifyOtp = async ({ email, otp }) => {
    try {
        const response = await axios.post(`${API_URL}/otp/verify`, { email, otp });
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) throw new Error(error.response.data.message);
        throw new Error("Network error. Please try again.");
    }
};

export const resetPassword = async (email, newPassword, confirmPassword) => {
    const response = await fetch(`${API_URL}/password/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword, confirmPassword }),
    });
    return response.json();
};