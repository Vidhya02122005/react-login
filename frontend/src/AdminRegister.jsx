import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AdminRegister.css';

const AdminAllRegisters = () => {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('access');
      const res = await axios.get('http://127.0.0.1:8000/api/accounts/admin-all-users/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUsers(res.data);
    } catch (error) {
      console.error(error);
      setMessage('Failed to fetch users. Make sure you are logged in.');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="registers-container">
      <div className="header-row">
        <h2>Registered Users Database</h2>
        <Link to="/admin/dashboard" className="back-btn">Back to Dashboard</Link>
      </div>

      {message && <p className="message">{message}</p>}

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Full Name</th>
            <th>Occupation</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.user.id}>
              <td>{user.user.id}</td>
              <td>{user.user.username}</td>
              <td>{user.user.email}</td>
              <td>{user.full_name || '-'}</td>
              <td>{user.occupation || '-'}</td>
              <td><button className="btn-delete">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminAllRegisters;
