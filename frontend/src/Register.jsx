import React from 'react'; // Removed { useState } to fix the warning
import { useNavigate, Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  
  const handleRegister = (e) => {
    e.preventDefault();
    // Backend registration logic here
    // Since we aren't storing data in state variables yet, we just redirect
    console.log("User registered (dummy action)");
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account</h2>
        <form onSubmit={handleRegister}>
          {/* We are using standard inputs without binding them to state yet */}
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="btn-auth">Sign Up</button>
        </form>
        <p>Already have an account? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
};

export default Register;