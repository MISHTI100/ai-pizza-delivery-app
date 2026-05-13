// src/pages/Cart.js
import React, { useState, useEffect } from "react";
import "./Cart.css"; // Custom CSS matching your previous layout

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);

    const totalPrice = savedCart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  }, []);

  const handleQuantityChange = (id, delta) => {
    const updatedCart = cartItems.map((item) =>
      item._id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const totalPrice = updatedCart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  };

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item._id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const totalPrice = updatedCart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  };

  if (cartItems.length === 0)
    return (
      <div className="cart-empty">
        <h2>Your cart is empty 😔</h2>
      </div>
    );

  return (
    <div className="cart-page" style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", color: "#000" }}>Your Cart</h1>
      <div className="cart-items-container">
        {cartItems.map((item) => (
          <div key={item._id} className="cart-item-box">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <div className="cart-quantity">
                <button onClick={() => handleQuantityChange(item._id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item._id, 1)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => handleRemove(item._id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <h2 style={{ textAlign: "center", marginTop: "2rem" }}>Total: ₹{total}</h2>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "1rem" }}>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
}
