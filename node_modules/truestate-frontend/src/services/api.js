// src/services/api.js
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`
});

export async function fetchSales(params) {
  const response = await api.get("/sales", { params });
  return response.data;
}

export async function fetchMetadata() {
  const response = await api.get("/sales/metadata");
  return response.data;
}
