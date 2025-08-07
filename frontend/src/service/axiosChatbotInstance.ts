import axios from "axios";
import { acquireToken } from "./auth.service";
import { msalInstance } from "../auth/authConfig";

const axiosChatbotInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_CHATBOT_BASE_URL,
});

// Request interceptor
axiosChatbotInstance.interceptors.request.use(
  async (config) => {
    // Dynamically set the Content-Type header based on the request data
    if (config.data instanceof FormData) {
      config.headers["Content-Type"] = "multipart/form-data";
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    // Add authorization token or other headers here

    const token = await acquireToken();

    config.headers["Authorization"] = `Bearer ${token}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosChatbotInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {

    const originalRequest = error.config;

    if (error.response && error.response.status === 400) {
      return Promise.reject(error);
    }
    // Check if the error is due to an unauthorized request
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const accounts = msalInstance.getAllAccounts();

      if (accounts.length > 0) {
        try {
          // Refresh the token
          const newToken = await acquireToken();

          // Update the original request with the new token
          originalRequest.headers["Authorization"] = `Bearer ${newToken}`;

          // Retry the original request
          return axios(originalRequest);
        } catch (tokenError) {
          console.error("Token refresh failed: ", tokenError);
          msalInstance.loginRedirect();
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosChatbotInstance;
