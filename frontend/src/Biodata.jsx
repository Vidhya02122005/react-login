
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Biodata.css";

export default function Biodata() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    dob: "",
    occupation: "",
    address: "",
    phone_number: "",
    college_name: "",
    department: "",
    mother_name: "",
    father_name: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("access");

  // ---------- Fetch existing biodata ----------
  useEffect(() => {
    if (!token) return;

    axios
      .get("http://localhost:8000/api/accounts/profile/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        if (res.data) {
          setFormData(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [token]);

  // ---------- Handle input changes ----------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ---------- Handle form submit (Create/Update) ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:8000/api/accounts/profile/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.status === 201 || res.status === 200) {
        setMessage(res.data.message || "Biodata saved successfully!");
        setFormData(res.data.profile);
      }
    } catch (err) {
      console.log(err);
      setMessage("Error saving biodata. Try again.");
    }
  };

  // ---------- Handle Delete biodata ----------
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your biodata?")) return;

    try {
      await axios.delete("http://localhost:8000/api/accounts/profile/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage("Biodata deleted successfully!");
      setFormData({
        full_name: "",
        dob: "",
        occupation: "",
        address: "",
        phone_number: "",
        college_name: "",
        department: "",
        mother_name: "",
        father_name: "",
      });
    } catch (err) {
      console.log(err);
      setMessage("Error deleting biodata.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="biodata-container">
      <h2>User Biodata Form</h2>

      {message && <p className="message">{message}</p>}

      <form className="biodata-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          value={formData.full_name}
          onChange={handleChange}
          required
        />

        <label>Date of Birth:</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="occupation"
          placeholder="Occupation"
          value={formData.occupation}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
        />

        <input
          type="text"
          name="college_name"
          placeholder="College Name"
          value={formData.college_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
        />

        <input
          type="text"
          name="mother_name"
          placeholder="Mother's Name"
          value={formData.mother_name}
          onChange={handleChange}
        />

        <input
          type="text"
          name="father_name"
          placeholder="Father's Name"
          value={formData.father_name}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        ></textarea>

        <div className="button-group">
          <button type="submit" className="save-btn">
            Save / Update
          </button>
          <button type="button" className="delete-btn" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </form>
    </div>
  );
}
