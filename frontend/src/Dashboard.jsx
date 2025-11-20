import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("user"); // remove user info
    alert("Logged out successfully!");
    navigate("/login");
  }

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        {user && <p>Welcome, <span className="username">{user.username}</span>!</p>}
      </div>

      {/* Example Cards */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Users</h3>
          <p>1</p>
        </div>
        <div className="card">
          <h3>Active Sessions</h3>
          <p>1</p>
        </div>
        <div className="card">
          <h3>Profile Settings</h3>
          <p>Manage Info</p>
        </div>
      </div>

      {/* Logout Button */}
      <button className="btn-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
