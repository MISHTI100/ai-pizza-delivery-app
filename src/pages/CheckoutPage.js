// src/pages/CheckoutPage.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [address, setAddress] = useState({ name: "", phone: "", street: "" });
  const [payment, setPayment] = useState("");
  const [paymentDetails, setPaymentDetails] = useState({ cardNumber: "", upiId: "" });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    if (savedCart.length === 0) {
      alert("Cart is empty!");
      navigate("/cart");
    }
    setCartItems(savedCart);
    const totalPrice = savedCart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    setTotal(totalPrice);
  }, [navigate]);

  const handlePlaceOrder = () => {
    if (!address.name || !address.phone || !address.street) {
      alert("Please fill all address fields!");
      return;
    }
    if (!payment) {
      alert("Please select a payment method!");
      return;
    }

    // Validate fake payment details
    if (payment === "Credit/Debit Card" && !paymentDetails.cardNumber) {
      alert("Enter card number");
      return;
    }
    if ((payment === "UPI" || payment === "Google Pay") && !paymentDetails.upiId) {
      alert("Enter UPI ID");
      return;
    }

    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push({ cart: cartItems, address, payment, date: new Date() });
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    setOrderPlaced(true);
  };

  if (cartItems.length === 0 && !orderPlaced)
    return (
      <div className="checkout-empty" style={{ textAlign: "center", padding: "2rem" }}>
        <h2>Your cart is empty 😔</h2>
      </div>
    );

  return (
    <div className="checkout-page" style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      {!orderPlaced ? (
        <>
          <h1 style={{ textAlign: "center", color: "#000" }}>Checkout</h1>

          {/* Address Form */}
          <div style={{ marginBottom: "1rem" }}>
            <input
              type="text"
              placeholder="Name"
              value={address.name}
              onChange={(e) => setAddress({ ...address, name: e.target.value })}
              style={{ width: "100%", padding: "10px", marginBottom: "0.5rem", fontSize: "1.1rem" }}
            />
            <input
              type="text"
              placeholder="Phone"
              value={address.phone}
              onChange={(e) => setAddress({ ...address, phone: e.target.value })}
              style={{ width: "100%", padding: "10px", marginBottom: "0.5rem", fontSize: "1.1rem" }}
            />
            <input
              type="text"
              placeholder="Street / Address"
              value={address.street}
              onChange={(e) => setAddress({ ...address, street: e.target.value })}
              style={{ width: "100%", padding: "10px", fontSize: "1.1rem" }}
            />
          </div>

          {/* Payment Options */}
          <div style={{ marginBottom: "1rem" }}>
            <h3>Payment Method</h3>
            {["COD", "Credit/Debit Card", "Google Pay", "UPI"].map((method) => (
              <div key={method} style={{ marginBottom: "0.5rem" }}>
                <input
                  type="radio"
                  id={method}
                  name="payment"
                  value={method}
                  checked={payment === method}
                  onChange={() => setPayment(method)}
                />
                <label htmlFor={method} style={{ marginLeft: "0.5rem", fontSize: "1.1rem" }}>
                  {method}
                </label>
              </div>
            ))}

            {/* Conditional Payment Inputs */}
            {(payment === "Credit/Debit Card") && (
              <input
                type="text"
                placeholder="Card Number"
                value={paymentDetails.cardNumber}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                style={{ width: "100%", padding: "10px", marginTop: "0.5rem", fontSize: "1.1rem" }}
              />
            )}
            {(payment === "UPI" || payment === "Google Pay") && (
              <input
                type="text"
                placeholder="Enter UPI ID"
                value={paymentDetails.upiId}
                onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                style={{ width: "100%", padding: "10px", marginTop: "0.5rem", fontSize: "1.1rem" }}
              />
            )}
          </div>

          {/* Order Summary */}
          <div style={{ marginBottom: "1rem" }}>
            <h3>Order Summary</h3>
            {cartItems.map((item) => (
              <div key={item._id}>
                {item.name} x {item.quantity} = ₹{item.price * item.quantity}
              </div>
            ))}
            <h4>Total: ₹{total}</h4>
          </div>

          <button
            onClick={handlePlaceOrder}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "green",
              color: "white",
              fontWeight: "700",
              cursor: "pointer",
              fontSize: "1.1rem",
              border: "none",
              borderRadius: "6px",
            }}
          >
            Place Order
          </button>
        </>
      ) : (
        <div className="order-success" style={{ textAlign: "center", padding: "2rem" }}>
          <h2>🎉 Your order has been placed successfully!</h2>
          <p>Thank you for ordering. Your pizzas will arrive soon.</p>
        </div>
      )}
    </div>
  );
}
