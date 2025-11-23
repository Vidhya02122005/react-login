import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/accounts/admin-login/', {
        username,
        password,
      });

      if (res.status === 200) {
        // Save JWT tokens
        localStorage.setItem('access', res.data.access);
        localStorage.setItem('refresh', res.data.refresh);
        localStorage.setItem('admin', JSON.stringify(res.data.admin));

        setMessage('Login successful!');
        setTimeout(() => navigate('/admin/dashboard'), 1000);
      }
    } catch (error) {
      console.error(error);
      if (error.response) {
        setMessage(error.response.data.error || 'Login failed. Try again.');
      } else {
        setMessage('Network error. Try again.');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="background-wrapper">
        <div className="grid-overlay"></div>
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="auth-box content-z-index">
        <h2>Admin Portal</h2>

        {message && <p className="message">{message}</p>}

        <form onSubmit={handleAdminLogin}>
          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Secret Key"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn-auth">Access Dashboard</button>
        </form>

        <p><Link to="/login">Go to User Login</Link></p>
      </div>
    </div>
  );
};

export default AdminLogin;
