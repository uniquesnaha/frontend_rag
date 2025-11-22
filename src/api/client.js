import axios from "axios";
const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/api";
export const api = axios.create({ baseURL, timeout: 60000 });