import axios from "axios";

const API = axios.create({
  baseURL: "https://bmicalculatorapi.onrender.com", // adjust if backend hosted elsewhere
});

// Fetch all
export const getPermissions = () => API.get("/api/permissions");

// Delete by ID
export const deletePermission = (id) => API.delete(`/api/permissions/${id}`);
