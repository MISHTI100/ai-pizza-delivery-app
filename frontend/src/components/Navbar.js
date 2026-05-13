import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ cartCount = 0 }) {
  const navigate = useNavigate();

  const buttonStyle = {
    backgroundColor: "#f0f0f0",  // light background
    color: "black",              // black text
    border: "1px solid #ccc",
    borderRadius: "4px",
    padding: "8px 15px",
    margin: "0 8px",
    cursor: "pointer",
    fontWeight: "600",
    position: "relative",
  };

  const badgeStyle = {
    position: "absolute",
    top: "0",
    right: "0",
    backgroundColor: "blue",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "0.7rem",
    fontWeight: "700",
    lineHeight: "1",
    transform: "translate(50%, -50%)",
  };

  const navStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f9f9f9",  // light background for navbar
    padding: "10px 20px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  return (
    <nav style={navStyle}>
      <div
        style={{ fontWeight: "bold", fontSize: "1.5rem", cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        Pizza Delivery
      </div>

      <div>
        <button style={buttonStyle} onClick={() => navigate("/")}>
          Home
        </button>
        <button style={buttonStyle} onClick={() => navigate("/custom-pizza")}>
          Custom Pizza
        </button>
        <button style={{ ...buttonStyle, position: "relative" }} onClick={() => navigate("/cart")}>
          Cart
          {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
        </button>
        <button style={buttonStyle} onClick={() => navigate("/login")}>
          Login
        </button>
        <button style={buttonStyle} onClick={() => navigate("/register")}>
          Register
        </button>
      </div>
    </nav>
  );
}
