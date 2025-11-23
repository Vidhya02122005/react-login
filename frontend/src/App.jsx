import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// User Components
import Home from './Home';
import Dashboard from './Dashboard'; // The landing page we built earlier
import Login from './Login';
import Register from './Register';
import Profile from './Profile';

// Admin Components
import AdminLogin from './AdminLogin';
import AdminRegister from './AdminRegister';
import AdminDashboard from './AdminDashboard';
import AdminAllRegisters from './AdminAllRegisters';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<Dashboard />} /> {/* Default Landing Page */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/all-registers" element={<AdminAllRegisters />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;