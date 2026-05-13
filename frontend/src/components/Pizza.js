// src/components/Pizza.jsx
import React from "react";
import "./Pizza.css";

const Pizza = ({ pizza, onAddToCart }) => {
  return (
    <div className="pizza-card">
      <img src={pizza.image} alt={pizza.name} className="pizza-image" />
      <h3>{pizza.name}</h3>
      <p>{pizza.description}</p>
      <p>Category: {pizza.category}</p>
      <p>Price: ₹{pizza.prices[0]}</p>
      <button onClick={() => onAddToCart(pizza)}>Add to Cart</button>
    </div>
  );
};

export default Pizza;
