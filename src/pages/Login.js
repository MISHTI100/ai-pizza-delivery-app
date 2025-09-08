// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      setMessage("No user found. Please register first!");
      return;
    }

    if (formData.email === savedUser.email && formData.password === savedUser.password) {
      setMessage("Login successful!");
      localStorage.setItem("loggedIn", "true");
      navigate("/cart");
    } else {
      setMessage("Invalid email or password");
    }
  };

  // Input style with bigger placeholder
  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "1rem",
    fontSize: "1.2rem", // bigger font for text
  };

  const placeholderStyle = {
    fontSize: "1.2rem", // bigger placeholder
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundColor: "#e0f7ff",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form className="login-form" onSubmit={handleSubmit} style={{ width: "350px" }}>
        <h2 style={{ textAlign: "center", color: "#000" }}>Login</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "blue",
            color: "white",
            border: "none",
            fontWeight: "700",
            cursor: "pointer",
            fontSize: "1.1rem",
          }}
        >
          Login
        </button>
        {message && <p className="login-message">{message}</p>}
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          Don't have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
