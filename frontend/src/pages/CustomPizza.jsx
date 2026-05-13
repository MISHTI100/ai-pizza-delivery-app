// src/pages/CustomPizza.jsx
import React, { useState } from "react";
import "./CustomPizza.css";

const CustomPizza = () => {
  const [pizza, setPizza] = useState({
    name: "",
    size: "Medium",
    toppings: [],
    quantity: 1,
    price: 250,
  });

  const toppingOptions = ["Cheese", "Tomato", "Onion", "Capsicum", "Olives", "Mushroom"];
  const sizePrices = { Small: 150, Medium: 250, Large: 350 };

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === "toppings") {
      let newToppings = [...pizza.toppings];
      if (checked) newToppings.push(value);
      else newToppings = newToppings.filter((t) => t !== value);
      setPizza({ ...pizza, toppings: newToppings });
    } else if (name === "size") {
      setPizza({ ...pizza, size: value, price: sizePrices[value] * pizza.quantity });
    } else if (name === "quantity") {
      const quantity = parseInt(value);
      setPizza({ ...pizza, quantity, price: sizePrices[pizza.size] * quantity });
    } else {
      setPizza({ ...pizza, [name]: value });
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const customPizza = {
      ...pizza,
      _id: Date.now().toString(),
      name: pizza.name || "Custom Pizza",
    };
    cart.push(customPizza);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Custom pizza added to cart!");
    setPizza({ name: "", size: "Medium", toppings: [], quantity: 1, price: sizePrices["Medium"] });
  };

  return (
    <div className="custom-pizza-page" style={{ backgroundColor: "#e0f7ff", minHeight: "100vh", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", color: "#000" }}>Build Your Custom Pizza</h1>
      <div className="custom-pizza-form">
        <input
          type="text"
          name="name"
          placeholder="Pizza Name (optional)"
          value={pizza.name}
          onChange={handleChange}
        />

        <label>Size:</label>
        <select name="size" value={pizza.size} onChange={handleChange}>
          {Object.keys(sizePrices).map((size) => (
            <option key={size} value={size}>
              {size} - ₹{sizePrices[size]}
            </option>
          ))}
        </select>

        <label>Toppings:</label>
        <div className="toppings-options">
          {toppingOptions.map((topping) => (
            <label key={topping}>
              <input
                type="checkbox"
                name="toppings"
                value={topping}
                checked={pizza.toppings.includes(topping)}
                onChange={handleChange}
              />
              {topping}
            </label>
          ))}
        </div>

        <label>Quantity:</label>
        <input
          type="number"
          name="quantity"
          min="1"
          value={pizza.quantity}
          onChange={handleChange}
        />

        <h3>Total Price: ₹{pizza.price}</h3>
        <button onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
};

export default CustomPizza;
