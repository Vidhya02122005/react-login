import React from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard">

      {/* Navbar */}
      <nav className="admin-nav">
        <h2>Admin Panel</h2>
        <ul>
          <li onClick={() => navigate("/admin-dashboard")}>Home</li>
          <li onClick={() => navigate("/admin-users")}>All Users</li>
          <li onClick={() => {
            localStorage.removeItem("admin");
            navigate("/admin-login");
          }}>Logout</li>
        </ul>
      </nav>

      <h1>Welcome Admin!</h1>
    </div>
  );
}
