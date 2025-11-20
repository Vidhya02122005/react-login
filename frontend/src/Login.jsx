import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(""); // now using email
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Both fields are required");
      return;
    }

    try {
      // Fetch to backend with email
      const response = await fetch("http://127.0.0.1:8000/api/accounts/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }) // send email
      });

      const data = await response.json();

      if (response.ok && data.user) {
        // Save user info to localStorage
        localStorage.setItem("user", JSON.stringify(data.user));
        alert("Login Successful!");
        navigate("/dashboard");
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again later.");
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2 className="title">Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="btn-login">Login</button>
        </form>

        <p className="switch-text">
          Don't have an account? <span onClick={() => navigate("/")}>Register</span>
        </p>
      </div>
    </div>
  );
}
