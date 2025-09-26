// utils/api.js
import axios from "axios";

// Default base URL (optional)
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api/v1";


export const apiRequest = async (url, method = "GET", options = {}) => {
  try {
    const { headers = {}, params = {}, data = {} } = options;

    const response = await axios({
      url: `${API_BASE_URL}${url}`,
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      params, // for GET query params
      data,   // for POST/PUT body
    });

    return response.data; // return only response data
  } catch (error) {
    // Optional: central error handling
    if (error.response) {
      // Server responded with a status code outside 2xx
      console.error("API Error:", error.response.data);
      throw error.response.data;
    } else {
      // Network or other errors
      console.error("Network Error:", error.message);
      throw { message: error.message };
    }
  }
};
