// src/pages/CustomPizza.js
import React, { useState } from "react";

const bases = [
  "Classic Hand Tossed",
  "Thin Crust",
  "Cheese Burst",
  "Wheat Thin Crust",
  "Fresh Pan Pizza",
];

const sauces = [
  "Tomato Basil",
  "Barbecue",
  "Garlic Ranch",
  "Pesto",
  "Alfredo",
];

const PRICE = 300;

export default function CustomPizza() {
  const [selectedBase, setSelectedBase] = useState(null);
  const [selectedSauce, setSelectedSauce] = useState(null);

  const buttonStyle = (selected) => ({
    backgroundColor: selected ? "#007BFF" : "#f0f0f0",
    color: selected ? "white" : "black",
    border: "1px solid #ccc",
    borderRadius: "4px",
    padding: "10px 15px",
    margin: "5px",
    cursor: "pointer",
    minWidth: "150px",
    fontWeight: "600",
  });

  const addToCart = () => {
    if (!selectedBase || !selectedSauce) {
      alert("Please select both a base and a sauce!");
      return;
    }

    const customPizza = {
      _id: Date.now().toString(),
      name: `Custom Pizza - ${selectedBase} & ${selectedSauce}`,
      price: PRICE,
      quantity: 1,
    };

    // 1. Fetch existing cart
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // 2. Add new item
    existingCart.push(customPizza);

    // 3. Save updated cart
    localStorage.setItem("cart", JSON.stringify(existingCart));

    alert(`${customPizza.name} added to cart for ₹${PRICE}!`);

    // 4. Reset selection
    setSelectedBase(null);
    setSelectedSauce(null);
  };

  return (
    <div style={{ padding: "2rem", backgroundColor: "#e0f7ff", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "1rem" }}>Build Your Custom Pizza</h1>

      <section style={{ marginBottom: "2rem" }}>
        <h2>Select Base</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {bases.map((base) => (
            <button
              key={base}
              style={buttonStyle(selectedBase === base)}
              onClick={() => setSelectedBase(base)}
            >
              {base}
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "2rem" }}>
        <h2>Select Sauce</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {sauces.map((sauce) => (
            <button
              key={sauce}
              style={buttonStyle(selectedSauce === sauce)}
              onClick={() => setSelectedSauce(sauce)}
            >
              {sauce}
            </button>
          ))}
        </div>
      </section>

      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h3>Total Price: ₹{PRICE}</h3>
      </div>

      <div style={{ textAlign: "center" }}>
        <button
          onClick={addToCart}
          style={{
            backgroundColor: "blue",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "700",
            fontSize: "1.1rem",
          }}
        >
          Add to Cart - ₹{PRICE}
        </button>
      </div>
    </div>
  );
}
