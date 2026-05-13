import Order from "../models/Order.js";
import Pizza from "../models/Pizza.js";

// Get All Orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
      .populate("pizzas.pizza");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: "Error fetching orders" });
  }
};

// Add Order
export const addOrder = async (req, res) => {
  try {
    const order = new Order(req.body);

    const savedOrder = await order.save();

    res.status(201).json(savedOrder);

  } catch (error) {
    res.status(400).json({ message: "Error adding order" });
  }
};

// AI + IoB Recommendation Feature
export const getRecommendations = async (req, res) => {
  try {

    // Find user orders
    const orders = await Order.find({
      user: req.params.userId
    }).populate("pizzas.pizza");

    // If no orders
    if (orders.length === 0) {
      const pizzas = await Pizza.find().limit(4);
      return res.json(pizzas);
    }

    // Get first ordered pizza category
    const firstPizza =
      orders[0].pizzas[0].pizza;

    const favoriteCategory =
      firstPizza.category;

    // Recommend similar pizzas
    const recommendedPizzas =
      await Pizza.find({
        category: favoriteCategory
      }).limit(4);

    res.json(recommendedPizzas);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching recommendations"
    });
  }
};