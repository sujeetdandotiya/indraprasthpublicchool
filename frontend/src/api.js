import axios from "axios";
import { SCHOOL_CONFIG } from "./config";

const api = axios.create({
  baseURL: `${SCHOOL_CONFIG.API_BASE_URL}/api`,
  withCredentials: true, // Sends HttpOnly JWT Cookie automatically on every request
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      window.dispatchEvent(
        new CustomEvent("school:session-expired", {
          detail: error.response?.data?.message || "Session expired. Please login again.",
        })
      );
    }
    return Promise.reject(error);
  }
);

export const getImageUrl = (path, fallback = "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80") => {
  if (!path) return fallback;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }
  return `${SCHOOL_CONFIG.API_BASE_URL}${path}`;
};

export default api;
