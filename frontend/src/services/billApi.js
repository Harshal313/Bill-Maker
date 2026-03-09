import axios from "axios";

const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_BACKEND_URL || "http://localhost:8000"}/api`,
});

export const createBill = async (payload) => {
  const response = await apiClient.post("/bills", payload);
  return response.data;
};

export const updateBill = async (billId, payload) => {
  const response = await apiClient.put(`/bills/${billId}`, payload);
  return response.data;
};

export const getBills = async () => {
  const response = await apiClient.get("/bills");
  return response.data;
};