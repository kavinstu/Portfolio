import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5050";

export const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("kp_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function assetUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  return `${API_BASE}${path}`;
}

export const fetchPortfolio = () => api.get("/api/portfolio").then((r) => r.data);
export const login = (username, password) =>
  api.post("/api/auth/login", { username, password }).then((r) => r.data);
export const verifyToken = () => api.get("/api/auth/verify").then((r) => r.data);
export const saveSection = (section, data) =>
  api.put(`/api/portfolio/${section}`, data).then((r) => r.data);
export const uploadImage = (file) => {
  const form = new FormData();
  form.append("image", file);
  return api
    .post("/api/upload", form, { headers: { "Content-Type": "multipart/form-data" } })
    .then((r) => r.data);
};
export const changePassword = (newPassword) =>
  api.put("/api/auth/password", { newPassword }).then((r) => r.data);
