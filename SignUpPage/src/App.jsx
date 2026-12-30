import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );

  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("red");
  const [strength, setStrength] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "password") {
      checkStrength(value);
    }
  };

  const checkStrength = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;

    setStrength(score);
  };

  const getStrength = () => {
    switch (strength) {
      case 1:
        return {
          width: "25%",
          color: "red",
          text: "Weak",
        };
      case 2:
        return {
          width: "50%",
          color: "orange",
          text: "Medium",
        };
      case 3:
        return {
          width: "75%",
          color: "gold",
          text: "Good",
        };
      case 4:
        return {
          width: "100%",
          color: "green",
          text: "Strong",
        };
      default:
        return {
          width: "0%",
          color: "gray",
          text: "",
        };
    }
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setMessageColor("red");
      setMessage("Please enter your name.");
      return;
    }

    if (!validateEmail(formData.email)) {
      setMessageColor("red");
      setMessage("Invalid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setMessageColor("red");
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessageColor("red");
      setMessage("Passwords do not match.");
      return;
    }

    setMessageColor("green");
    setMessage("Account created successfully!");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setStrength(0);
  };

  const bar = getStrength();

  return (
    <div className="container">
      <form className="signup-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email Address"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            type="button"
            className="show-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="strength-bar">
          <div
            className="strength"
            style={{
              width: bar.width,
              background: bar.color,
            }}
          ></div>
        </div>

        <small>{bar.text}</small>

        <input
          type="password"
          placeholder="Confirm Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <button className="signup-btn">Sign Up</button>

        <p
          style={{
            color: messageColor,
            marginTop: "15px",
            fontWeight: "bold",
          }}
        >
          {message}
        </p>
      </form>
    </div>
  );
}

export default App;