import React, { useEffect, useState } from "react";
import "./Home.css"; // uses existing theme
import axios from "axios";

export default function ViewProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token"); // if using token
      const response = await axios.get("http://127.0.0.1:8000/api/profile/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      setProfile(response.data);
    } catch (error) {
      console.error("Profile Fetch Error:", error);
      setProfile(null);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="home-container">
        <div className="profile-management-area">
          <div className="profile-display-card">
            <h2>Loading Profile...</h2>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="home-container">
        <div className="profile-management-area">
          <div className="profile-display-card">
            <h2>No Profile Found</h2>
            <p style={{ textAlign: "center", marginTop: "20px" }}>
              Please create your biodata from the dashboard.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* NAVBAR */}
      <nav className="user-navbar">
        <div className="nav-brand">Student Portal</div>

        <div className="nav-links">
          <button onClick={() => (window.location.href = "/home")}>Home</button>
          <button className="logout-btn" onClick={() => {
              localStorage.clear();
              window.location.href = "/";
          }}>
            Logout
          </button>
        </div>
      </nav>

      {/* Profile Display */}
      <div className="profile-management-area">
        <div className="profile-display-card">
          <h2>Your Profile</h2>

          {/* Avatar */}
          <div
            style={{
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #7209b7, #f72585)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: "0 auto 25px",
              fontSize: "3rem",
              fontWeight: "700",
            }}
          >
            {profile.full_name ? profile.full_name.charAt(0) : "U"}
          </div>

          {/* USER NAME + EMAIL */}
          <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
            {profile.full_name || "No Name Added"}
          </h3>

          <p style={{ textAlign: "center", color: "var(--text-muted)" }}>
            {profile.email || "No Email Found"}
          </p>

          <hr style={{ margin: "30px 0", borderColor: "rgba(255,255,255,0.2)" }} />

          {/* FULL DATA */}
          <div className="profile-details-grid">
            <p>
              <strong>Date of Birth:</strong> {profile.dob || "Not Provided"}
            </p>
            <p>
              <strong>Occupation:</strong> {profile.occupation || "Not Provided"}
            </p>
            <p style={{ gridColumn: "span 2" }}>
              <strong>Address:</strong> {profile.address || "Not Provided"}
            </p>
          </div>

          {/* EDIT BUTTON */}
          <button
            className="btn-edit-profile"
            onClick={() => (window.location.href = "/edit-profile")}
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
