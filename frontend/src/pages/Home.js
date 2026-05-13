// src/pages/Home.js

import React, { useEffect, useState } from "react";
import "./Home.css";
import PizzaCard from "../components/PizzaCard";

const pizzas = [
  {
    _id: "1",
    name: "BBQ Chicken",
    description: "Grilled chicken with BBQ sauce & cheese",
    image: "/images/BBQChicken.jpg",
    category: "Non-Vegetarian",
    price: 450,
  },
  {
    _id: "2",
    name: "Cheese Burst",
    description: "Cheesy goodness with extra cheese",
    image: "/images/cheeseburst1.jpg",
    category: "Vegetarian",
    price: 350,
  },
  {
    _id: "3",
    name: "Deluxe",
    description: "Deluxe toppings with extra cheese & veggies",
    image: "/images/deluxe.jpg",
    category: "Vegetarian",
    price: 520,
  },
  {
    _id: "4",
    name: "Farmhouse",
    description: "Onion, capsicum, tomato & grilled mushroom",
    image: "/images/farmhouse.jpg",
    category: "Vegetarian",
    price: 400,
  },
  {
    _id: "5",
    name: "Margherita",
    description: "Classic delight with 100% real mozzarella cheese",
    image: "/images/margherita.jpg",
    category: "Vegetarian",
    price: 300,
  },
  {
    _id: "6",
    name: "Mexican",
    description: "Mexican herbs & veggies with spicy toppings",
    image: "/images/mexican.jpg",
    category: "Vegetarian",
    price: 480,
  },
  {
    _id: "7",
    name: "Paneer Tikka",
    description: "Paneer tikka with capsicum & onions",
    image: "/images/PaneerTikka.jpg",
    category: "Vegetarian",
    price: 500,
  },
  {
    _id: "8",
    name: "Pepperoni",
    description: "A classic favorite loaded with pepperoni & cheese",
    image: "/images/pepperoni.jpg",
    category: "Non-Vegetarian",
    price: 580,
  },
  {
    _id: "9",
    name: "Peri Peri",
    description: "Spicy peri peri chicken with onions & peppers",
    image: "/images/peri.jpg",
    category: "Non-Vegetarian",
    price: 530,
  },
  {
    _id: "10",
    name: "Veg Supreme",
    description: "Loaded with fresh vegetables & cheese",
    image: "/images/veggiesupreme.jpg",
    category: "Vegetarian",
    price: 420,
  },
];

export default function Home() {

  const [recommendations, setRecommendations] = useState([]);

  // AI + IoB Recommendation Logic
  useEffect(() => {

    const vegPizzas =
      pizzas.filter(
        (pizza) =>
          pizza.category === "Vegetarian"
      );

    setRecommendations(
      vegPizzas.slice(0, 4)
    );

  }, []);

  // Add To Cart
  const addToCart = (pizza) => {

    const existingCart =
      JSON.parse(
        localStorage.getItem("cart")
      ) || [];

    const itemIndex =
      existingCart.findIndex(
        (item) =>
          item._id === pizza._id
      );

    if (itemIndex !== -1) {

      existingCart[itemIndex]
        .quantity += 1;

    } else {

      existingCart.push({
        ...pizza,
        quantity: 1,
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    alert(`${pizza.name} added to cart!`);
  };

  return (
    <div
      className="home-container"
      style={{
        backgroundColor: "#e0f7ff",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          color: "#000",
        }}
      >
        Our Pizzas
      </h1>

      <div
        className="pizzas-grid"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "center",
        }}
      >

        {pizzas.map((pizza) => (

          <PizzaCard
            key={pizza._id}
            pizza={pizza}
            onAddToCart={() =>
              addToCart(pizza)
            }
          />

        ))}

      </div>


      {/* AI Recommendation Section */}

      <h2
        style={{
          textAlign: "center",
          marginTop: "3rem",
          color: "#000",
        }}
      >
        Recommended For You
      </h2>

      <div
        className="pizzas-grid"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "center",
        }}
      >

        {recommendations.map((pizza) => (

          <PizzaCard
            key={pizza._id}
            pizza={pizza}
            onAddToCart={() =>
              addToCart(pizza)
            }
          />

        ))}

      </div>

    </div>
  );
}