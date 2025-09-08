// src/pages/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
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
    // Save to localStorage
    localStorage.setItem("user", JSON.stringify(formData));
    setMessage("Registered successfully! You can now log in.");
    setFormData({ name: "", email: "", password: "" });

    // Redirect to login after 2 seconds
    setTimeout(() => navigate("/login"), 2000);
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "1rem",
    fontSize: "1.2rem", // bigger placeholder/text
  };

  return (
    <div
      className="register-page"
      style={{
        backgroundColor: "#e0f7ff",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form className="register-form" onSubmit={handleSubmit} style={{ width: "350px" }}>
        <h2 style={{ textAlign: "center", color: "#000" }}>Register</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />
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
            backgroundColor: "green",
            color: "white",
            fontWeight: "700",
            border: "none",
            cursor: "pointer",
            fontSize: "1.1rem",
          }}
        >
          Register
        </button>
        {message && <p className="register-message" style={{ textAlign: "center", marginTop: "1rem" }}>{message}</p>}
        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
