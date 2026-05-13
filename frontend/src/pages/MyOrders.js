// src/pages/MyOrders.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyOrders.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Replace with your backend API URL
  const API_ORDERS = "https://pizza-mern-2.onrender.com/api/orders/myorders";

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); // assuming JWT token stored in localStorage
        const res = await axios.get(API_ORDERS, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load orders");
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="loading">Loading your orders...</div>;
  if (error) return <div className="error">{error}</div>;
  if (orders.length === 0) return <div className="no-orders">You have no orders yet.</div>;

  return (
    <div
      className="my-orders-page"
      style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}
    >
      <h1 style={{ textAlign: "center", color: "#000" }}>My Orders</h1>
      <div className="orders-container">
        {orders.map((order) => (
          <div key={order._id} className="order-box">
            <h3>Order ID: {order._id}</h3>
            <p>Placed At: {new Date(order.createdAt).toLocaleString()}</p>
            <p>Total Price: ₹{order.totalPrice}</p>
            <p>Payment Status: {order.paymentStatus}</p>
            <p>Delivery Status: {order.deliveryStatus}</p>
            <div className="order-items">
              <h4>Items:</h4>
              {order.orderItems.map((item, idx) => (
                <p key={idx}>
                  {item.name} - Qty: {item.quantity} - ₹{item.price * item.quantity}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
