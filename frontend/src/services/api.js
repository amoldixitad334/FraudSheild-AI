import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
    headers: {
        "Content-Type": "application/json",
    },
});

export const checkHealth = async () => {
    const response = await API.get("/health");
    return response.data;
};

export const predictFraud = async (features) => {
    const response = await API.post("/predict", {
        features: features,
    });

    return response.data;
};

export const getExplanation = async (transactionId) => {
    const response = await API.get(`/explain/${transactionId}`);
    return response.data;
};

export const getTransactions = async () => {
    const response = await API.get("/transactions");
    return response.data;
};

export const getDashboardStats = async () => {
    const response = await API.get("/dashboard/stats");
    return response.data;
};

export default API;