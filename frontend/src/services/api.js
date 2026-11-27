
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all shortened URLs
export const getAllUrls = async () => {
  const response = await API.get("/urls");
  return response.data;
};

// Create a short URL
export const shortenUrl = async (originalUrl) => {
  const response = await API.post("/urls/shorten", {
    originalUrl,
  });
  return response.data;
};

// Get URL details using short code
export const getUrlByCode = async (code) => {
  const response = await API.get(`/urls/${code}`);
  return response.data;
};

// Delete a URL
export const deleteUrl = async (code) => {
  const response = await API.delete(`/urls/${code}`);
  return response.data;
};

export default API;
