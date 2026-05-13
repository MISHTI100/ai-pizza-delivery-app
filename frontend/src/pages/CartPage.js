// src/pages/CartPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
    calculateTotal(savedCart);
  }, []);

  const calculateTotal = (items) => {
    const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(totalPrice);
  };

  const handleQuantityChange = (id, delta) => {
    const updatedCart = cartItems.map((item) =>
      item._id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    calculateTotal(updatedCart);
  };

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    calculateTotal(updatedCart);
  };

  const proceedToCheckout = () => {
    const loggedIn = localStorage.getItem("loggedIn");
    if (!loggedIn) {
      alert("Please login first to proceed!");
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Your cart is empty 😔</h2>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", color: "#000", marginBottom: "2rem" }}>Your Cart</h1>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#d9f2ff", textAlign: "left" }}>
            <th style={thStyle}>Pizza</th>
            <th style={thStyle}>Quantity</th>
            <th style={thStyle}>Price</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item._id}>
              <td style={tdStyle}>{item.name}</td>
              <td style={tdStyle}>
                <button onClick={() => handleQuantityChange(item._id, -1)} style={qtyBtnStyle}>−</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item._id, 1)} style={qtyBtnStyle}>+</button>
              </td>
              <td style={tdStyle}>₹{item.price * item.quantity}</td>
              <td style={tdStyle}>
                <button onClick={() => handleRemove(item._id)} style={removeBtnStyle}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ textAlign: "right", marginTop: "2rem" }}>Total: ₹{total}</h2>

      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <button onClick={proceedToCheckout} style={checkoutBtnStyle}>Proceed to Checkout</button>
      </div>
    </div>
  );
}

// Styles
const thStyle = { padding: "10px", borderBottom: "1px solid #ccc" };
const tdStyle = { padding: "10px", borderBottom: "1px solid #ccc" };

const qtyBtnStyle = {
  padding: "4px 8px",
  backgroundColor: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

const removeBtnStyle = {
  padding: "4px 10px",
  backgroundColor: "#dc3545",
  color: "#fff",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

const checkoutBtnStyle = {
  padding: "10px 20px",
  backgroundColor: "#28a745",
  color: "#fff",
  fontSize: "1rem",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
