// src/api.js
import axios from "axios";

// Replace with your Render backend URL
const BASE_URL = "https://mern-backend-1-js6k.onrender.com/";

// Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token automatically if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // JWT token stored in localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// Example API calls

export const fetchPizzas = () => api.get("/pizzas");

export const fetchPizzaById = (id) => api.get(`/pizzas/${id}`);

export const createPizza = (pizzaData) => api.post("/pizzas", pizzaData);

export const updatePizza = (id, pizzaData) => api.put(`/pizzas/${id}`, pizzaData);

export const deletePizza = (id) => api.delete(`/pizzas/${id}`);

export const registerUser = (userData) => api.post("/users/register", userData);

export const loginUser = (userData) => api.post("/users/login", userData);

export const fetchMyOrders = () => api.get("/orders/myorders");

export const createOrder = (orderData) => api.post("/orders", orderData);

export const fetchAllOrders = () => api.get("/orders"); // Admin only
