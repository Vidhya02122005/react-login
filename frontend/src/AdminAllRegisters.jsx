import React, { useEffect, useState } from "react";
import "./AdminAllRegisters.css";

export default function AdminAllRegisters() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/accounts/admin/all-users/", {
      method: "GET",
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="admin-table-container">
      <h2>All Registered User Biodata</h2>
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>College</th>
            <th>Department</th>
            <th>Mother</th>
            <th>Father</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, index) => (
            <tr key={index}>
              <td>{u.user.username}</td>
              <td>{u.dob}</td>
              <td>{u.phone_number}</td>
              <td>{u.college_name}</td>
              <td>{u.department}</td>
              <td>{u.mother_name}</td>
              <td>{u.father_name}</td>
              <td>{u.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
