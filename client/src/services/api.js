
import axios from "axios";

const baseURL = import.meta.env.DEV
  ? import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
  : "/api/v1";

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
}); 

// Current access token
let accessToken = null;

// AuthContext se token update karna
export const setApiAccessToken = (token) => {
  accessToken = token;
};

// AuthContext ke callbacks
let onTokenRefreshed = () => {};
let onSessionExpired = () => {};

export const setApiAuthHandlers = (handlers) => {
  onTokenRefreshed = handlers.onTokenRefreshed;
  onSessionExpired = handlers.onSessionExpired;
};

// Har request ke saath access token bhejna
api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Ek time par sirf ek refresh request
let refreshPromise = null;

// 401 response handle karna
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/refresh") &&
      !originalRequest.url?.includes("/auth/logout")
    ) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(
              `${baseURL}/auth/refresh`,
              {},
              { withCredentials: true }
            )
            .then((response) => {
              const newToken = response.data.data.accessToken;

              setApiAccessToken(newToken);
              onTokenRefreshed(newToken);

              return newToken;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const newToken = await refreshPromise;

        originalRequest.headers.Authorization =
          `Bearer ${newToken}`;

        // Original request dobara bhejna
        return api(originalRequest);
      } catch (refreshError) {
        setApiAccessToken(null);
        onSessionExpired();

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
