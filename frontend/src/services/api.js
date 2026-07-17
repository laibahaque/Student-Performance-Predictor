import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://127.0.0.1:8000",
  timeout: 15000,
});

export const getHealth = () => api.get("/");
export const getModelInfo = () => api.get("/model-info");
export const predictPerformance = (payload) => api.post("/predict", payload);

export default api;
