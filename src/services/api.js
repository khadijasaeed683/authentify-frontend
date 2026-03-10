import axios from "axios";

// import.meta.env.VITE_API_URL is set in Vercel. 
// If it's not found (like when you run locally), it falls back to your local FastAPI.
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:7860";

const API = axios.create({
  baseURL: API_BASE_URL,
});

export const refineText = async (data) => {
  try {
    // data should be { text: "your text", tone: "human" }
    const response = await API.post("/refine", data);
    return response.data;
  } catch (error) {
    console.error("API Connection Error:", error.response?.data || error.message);
    throw error;
  }
};