/**
 * Central Axios instance.
 */

import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

/**
 * FastAPI/Pydantic error shapes vary:
 * - HTTPException(detail="some string")           -> data.detail is a string
 * - 422 validation errors                          -> data.detail is an array of
 *   { loc, msg, type } objects
 * - Some custom handlers                            -> data.message is a string
 * This always returns a plain string (or null), so callers never try to
 * render a raw object/array as an error message.
 */
function extractErrorMessage(data) {
  if (!data) return null;
  if (typeof data === "string") return data;

  if (typeof data.detail === "string") return data.detail;
  if (Array.isArray(data.detail)) {
    return data.detail.map((d) => d.msg || JSON.stringify(d)).join(" ");
  }

  if (typeof data.message === "string") return data.message;

  return null;
}

// Request interceptor - add token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("campusfix_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (import.meta.env.DEV) {
      console.log(
        `[API Request] ${config.method.toUpperCase()} ${config.url}`,
        config.data || {},
      );
    }

    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  },
);

// Response interceptor - handle errors
axiosClient.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`[API Response] ${response.config.url}`, response.data);
    }
    return response;
  },
  (error) => {
    console.error("API Error:", {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      config: {
        url: error.config?.url,
        method: error.config?.method,
        data: error.config?.data,
      },
    });

    // Network error (no response at all - CORS, server down, offline, timeout)
    if (!error.response) {
      error.message =
        "Network error - Please check your internet connection and server status.";
      return Promise.reject(error);
    }

    const status = error.response.status;
    const isLoginPage = window.location.pathname === "/login";
    const isLoginRequest = error.config?.url?.includes("/auth/login");
    const isRegisterRequest = error.config?.url?.includes("/auth/register");

    // Normalize the server error into a clean string, always.
    const extracted = extractErrorMessage(error.response.data);
    if (extracted) {
      error.message = extracted;
    }

    // Handle 401 Unauthorized
    if (
      status === 401 &&
      !isLoginPage &&
      !isLoginRequest &&
      !isRegisterRequest
    ) {
      localStorage.removeItem("campusfix_token");
      localStorage.removeItem("campusfix_user");
      window.location.href = "/login?session=expired";
    }

    // Handle 403 Forbidden
    if (status === 403) {
      error.message =
        error.message || "You don't have permission to perform this action.";
    }

    // Handle 404 Not Found
    if (status === 404) {
      error.message = error.message || "The requested resource was not found.";
    }

    // Handle 500 Server Error
    if (status >= 500) {
      error.message = "Server error. Please try again later.";
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
