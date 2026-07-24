import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const analyzeWebsite = (url) =>
  API.post("/analyze", { url });

export default API;