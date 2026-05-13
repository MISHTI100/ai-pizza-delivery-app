// src/pages/Checkout.js
import React, { useState, useEffect } from "react";
import "./Checkout.css"; // Custom CSS matching your layout

export default function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);

    const totalPrice = savedCart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  }, []);

  const handlePlaceOrder = () => {
    // Fake payment success
    setOrderPlaced(true);
    localStorage.removeItem("cart");
  };

  if (cartItems.length === 0 && !orderPlaced)
    return (
      <div className="checkout-empty">
        <h2>Your cart is empty 😔</h2>
      </div>
    );

  return (
    <div
      className="checkout-page"
      style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}
    >
      {!orderPlaced ? (
        <>
          <h1 style={{ textAlign: "center", color: "#000" }}>Checkout</h1>
          <div className="checkout-items-container">
            {cartItems.map((item) => (
              <div key={item._id} className="checkout-item-box">
                <img src={item.image} alt={item.name} className="checkout-item-image" />
                <div className="checkout-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Subtotal: ₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          <h2 style={{ textAlign: "center", marginTop: "2rem" }}>Total: ₹{total}</h2>
          <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
            <button className="place-order-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </>
      ) : (
        <div className="order-success">
