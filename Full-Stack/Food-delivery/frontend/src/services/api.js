import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true, // ✅ add this to allow cookies / credentials
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  // ✅ Only attach token for protected routes
  const publicPaths = ["/restaurants"];
  if (!publicPaths.includes(config.url) && token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
