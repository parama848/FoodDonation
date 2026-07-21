import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../utils/constants";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

// Attach JWT from localStorage on every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("fb_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralized error + auth handling.
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong";

    if (status === 401) {
      localStorage.removeItem("fb_token");
      localStorage.removeItem("fb_user");
      if (!window.location.pathname.startsWith("/login")) {
        toast.error("Session expired. Please sign in again.");
        window.location.replace("/login");
      }
    } else if (status >= 500) {
      toast.error("Server error. Please try again.");
    }

    return Promise.reject({ ...error, displayMessage: message });
  },
);

export default api;
