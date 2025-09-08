// src/pages/PizzaList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PizzaList.css";

const PizzaList = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_PIZZAS = "https://pizza-mern-2.onrender.com/api/pizzas";

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const res = await axios.get(API_PIZZAS);
        setPizzas(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch pizzas");
        setLoading(false);
      }
    };
    fetchPizzas();
  }, []);

  const handleAddToCart = (pizza) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...pizza, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${pizza.name} added to cart!`);
  };

  if (loading) return <div className="loading">Loading pizzas...</div>;
  if (error) return <div className="error">{error}</div>;
  if (pizzas.length === 0) return <div className="no-pizzas">No pizzas available.</div>;

  return (
    <div className="pizza-list-page" style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", color: "#000" }}>Our Pizzas</h1>
      <div className="pizza-container">
        {pizzas.map((pizza) => (
          <div key={pizza._id} className="pizza-card">
            <img src={pizza.image} alt={pizza.name} className="pizza-image" />
            <h3>{pizza.name}</h3>
            <p>{pizza.description}</p>
            <p>Category: {pizza.category}</p>
            <p>Price: ₹{pizza.prices[0]}</p>
            <button onClick={() => handleAddToCart(pizza)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PizzaList;
