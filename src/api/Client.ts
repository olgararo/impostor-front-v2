import axios from "axios";

export const Client = axios.create({
  baseURL: import.meta.env.VITE_URL || "http://localhost:3000/api",
  withCredentials: true
});