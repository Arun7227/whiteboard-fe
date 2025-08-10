import axios from "axios";
import {
  getAuthToken,
  getRefreshToken,
  setAuthToken,
  clearAuth,
} from "../utils/auth";

// Main API instance
const api = axios.create({
  baseURL: "http://localhost:3010/api/v1", // ✅ Your main backend
  withCredentials: true,
});

// 🔐 Request Interceptor → Attach Access Token
api.interceptors.request.use((config) => {
    debugger
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 🔄 Response Interceptor → Handle Expired Access Token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    debugger
    const originalRequest = error.config;

    // If request already retried, or not a 401 error → reject
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }
      window.location.href = "/login"; 

    // originalRequest._retry = true;

    // const refreshToken = getRefreshToken();
    // if (!refreshToken) {
    //   clearAuth();
    //   window.location.href = "/login"; // 🔁 Force redirect
    //   return Promise.reject(error);
    // }

    // try {
    //   // 🔄 Refresh token request (use correct base URL)
    //   const { data } = await axios.post(
    //     "http://localhost:3010/api/auth/refresh",
    //     { token: refreshToken },
    //     { withCredentials: true }
    //   );

    //   // ✅ Save new access token
    //   setAuthToken(data.accessToken);

    //   // 🔁 Retry original request with new token
    //   originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
    //   return api(originalRequest);
    // } catch (refreshError) {
    //   clearAuth();
    //   window.location.href = "/login";
    //   return Promise.reject(refreshError);
    // }
  }
);

export default api;
