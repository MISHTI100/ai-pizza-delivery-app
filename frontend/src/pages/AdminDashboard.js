// src/pages/AdminDashboard.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [pizzas, setPizzas] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Replace with your backend API URLs
  const API_PIZZAS = "https://pizza-mern-2.onrender.com/api/pizzas";
  const API_ORDERS = "https://pizza-mern-2.onrender.com/api/orders";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pizzasRes = await axios.get(API_PIZZAS);
        const ordersRes = await axios.get(API_ORDERS);
        setPizzas(pizzasRes.data);
        setOrders(ordersRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load admin data");
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div
      className="admin-dashboard"
      style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}
    >
      <h1 style={{ textAlign: "center", color: "#000" }}>Admin Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>Total Pizzas</h2>
          <p>{pizzas.length}</p>
        </div>
        <div className="dashboard-card">
          <h2>Total Orders</h2>
          <p>{orders.length}</p>
        </div>
      </div>

      <div className="admin-actions">
        <h2>Admin Actions</h2>
        <button>Add Pizza</button>
        <button>Update Pizza</button>
        <button>Delete Pizza</button>
        <button>View Orders</button>
      </div>
    </div>
  );
}
