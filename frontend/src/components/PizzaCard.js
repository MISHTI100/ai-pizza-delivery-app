import React from "react";

export default function PizzaCard({ pizza, onAddToCart }) {
  return (
    <div
      className="pizza-card"
      style={{
        width: "250px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        backgroundColor: "#fff",
        boxShadow: "0 2px 8px rgba(19, 6, 6, 0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <img
        src={pizza.image}
        alt={pizza.name}
        style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "6px" }}
      />
      <h3 style={{ marginTop: "0.5rem", color: "#222" }}>{pizza.name}</h3>
      <p style={{ fontSize: "0.9rem", color: "#555", minHeight: "50px" }}>{pizza.description}</p>
      <p style={{ fontWeight: "600", color: pizza.category === "Vegetarian" ? "green" : "red" }}>
        Category: {pizza.category}
      </p>
      <p style={{ fontSize: "1.2rem", color: "black", fontWeight: "bold" }}>
        ₹{pizza.price}
      </p>
      <button
        onClick={onAddToCart}
        style={{
          marginTop: "auto",
          backgroundColor: "blue",
          color: "#fff",
          padding: "0.5rem 1rem",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
