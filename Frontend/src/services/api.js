import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_BACKEND_API_URL ||
    (import.meta.env.PROD ? "/api" : "http://localhost:8000/api"),
  headers: {
    "Content-Type": "application/json",
  },
});


// Sending token in the http header
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
