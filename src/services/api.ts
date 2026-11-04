import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore';

// Assuming FastAPI backend runs on 8000
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to attach the JWT token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Shared so that several requests failing at once trigger a single refresh.
// Supabase rotates refresh tokens, so parallel refreshes with the same token would fail.
let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = (refreshToken: string) => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${API_URL}/api/auth/refresh`, { refresh_token: refreshToken })
      .then((response) => {
        const { access_token, refresh_token: newRefreshToken } = response.data;
        useAuthStore.setState({ token: access_token, refreshToken: newRefreshToken || refreshToken });
        return access_token as string;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

// Add a response interceptor to handle 401s (token expiry)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // A 401 from login/signup/refresh means bad credentials, not an expired token
    const isAuthRequest = /\/api\/auth\/(login|signup|refresh)/.test(originalRequest?.url || '');

    if (error.response && error.response.status === 401 && originalRequest && !originalRequest._retry && !isAuthRequest) {
      originalRequest._retry = true;
      const refreshToken = useAuthStore.getState().refreshToken;

      if (refreshToken) {
        try {
          const access_token = await refreshAccessToken(refreshToken);

          // Retry the original request with new token
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return api(originalRequest);
        } catch (refreshError) {
          // Refresh failed, logout
          useAuthStore.getState().logout();
          return Promise.reject(refreshError);
        }
      } else {
        useAuthStore.getState().logout();
      }
    }
    return Promise.reject(error);
  }
);

export default api;
