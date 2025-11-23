import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      
      {/* --- NEW ANIMATED BACKGROUND --- */}
      <div className="background-wrapper">
        <div className="grid-overlay"></div>
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <div className="content-wrapper">
        
        <div className="header-section">
          <div className="badge-container">
            <span className="badge">Portal Selection</span>
          </div>
          <h1 className="hero-title">
            Select Your Access Point
          </h1>
          <p className="subtitle">
            Secure authentication gateway. Please select your portal to continue.
          </p>
        </div>

        <div className="cards-grid">
          
          {/* USER CARD (Uses primary portal-card style) */}
          <div className="portal-card user-theme">
            <div className="card-interior">
              <div className="icon-box">👤</div>
              <h2>User Login</h2>
              <p>Access your personal dashboard, profile, and services.</p>
              
              <Link to="/login" className="btn-select-gradient">
                User Sign In
              </Link>
              <div className="link-row">
                <Link to="/register">New User? Create Account</Link>
              </div>
            </div>
          </div>

          {/* ADMIN CARD (Uses primary portal-card style for similarity) */}
          <div className="portal-card admin-theme">
            <div className="card-interior">
              <div className="icon-box">🛡️</div>
              <h2>Admin Login</h2>
              <p>System configuration, user management, and security logs.</p>
              
              <Link to="/admin/login" className="btn-select-gradient">
                Admin Access
              </Link>
              <div className="link-row">
                <span>Authorized Personnel Only</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;