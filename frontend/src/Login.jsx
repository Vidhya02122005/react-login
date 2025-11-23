import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const res = await axios.post('http://localhost:8000/api/accounts/login/', {
        email,
        password
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      // Save JWT tokens in localStorage
      localStorage.setItem('access', res.data.access);
      localStorage.setItem('refresh', res.data.refresh);

      setMessage('Login successful!');
      setTimeout(() => navigate('/home'), 1000); // redirect after 1s
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || 'Login failed. Try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>User Sign In</h2>
        {message && <p className="message">{message}</p>}
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <button type="submit" className="btn-auth">Sign In</button>
        </form>
        <p>Don't have an account? <Link to="/register">Sign Up</Link></p>
        <p><Link to="/admin/login" style={{color:'#888'}}>Go to Admin Login</Link></p>
      </div>
    </div>
  );
};

export default Login;
