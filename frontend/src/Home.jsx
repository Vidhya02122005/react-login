import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

// --- MOCK API (Replace later with real backend calls) ---
const mockFetchProfile = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(null);  // First-time user – no profile available
        }, 500);
    });
};

const mockSaveBiodata = (data) => {
    console.log("Saving to backend:", data);
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({
                success: true,
                newProfile: {
                    ...data,
                    createdDate: new Date().toLocaleDateString(),
                    lastUpdated: new Date().toLocaleTimeString()
                }
            });
        }, 1000);
    });
};

// -----------------------------------------------
const Home = () => {
    const navigate = useNavigate();

    // States
    const [profileData, setProfileData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});

    // Fetch initial profile
    useEffect(() => {
        const fetchData = async () => {
            const data = await mockFetchProfile();
            setProfileData(data);
            setIsLoading(false);
        };
        fetchData();
    }, []);

    // ---- Handlers ----
    const handleLogout = () => navigate('/');

    const openCreateForm = () => {
        setFormData({});
        setIsEditing(true);
    };

    const openProfileView = () => setIsEditing(false);

    const openEditForm = () => {
        setFormData(profileData);
        setIsEditing(true);
    };

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const res = await mockSaveBiodata(formData);
        if (res.success) {
            setProfileData(res.newProfile);
            setIsEditing(false);
        }
        
        setIsLoading(false);
    };

    // ---- Conditional Rendering ----
    let content;

    if (isLoading) {
        content = <p className="loading-text">Loading...</p>;
    } 
    else if (isEditing || profileData === null) {
        content = (
            <ProfileForm
                data={formData}
                onChange={handleFormChange}
                onSubmit={handleFormSubmit}
                isEditing={profileData !== null}
                onCancel={profileData ? openProfileView : undefined}
            />
        );
    }
    else {
        content = <ProfileDisplay data={profileData} onEdit={openEditForm} />;
    }

    return (
        <div className="home-container">
            <NavBar 
                onLogout={handleLogout}
                onProfileView={openProfileView}
                onCreateForm={openCreateForm}
            />
            <div className="profile-management-area">
                {content}
            </div>
        </div>
    );
};

// -----------------------------------------------
// NAVBAR
const NavBar = ({ onLogout, onProfileView, onCreateForm }) => (
    <nav className="user-navbar">
        <div className="nav-brand">User Portal</div>
        <div className="nav-links">
            <button onClick={onProfileView}>View Profile</button>
            <button onClick={onCreateForm}>Biodata Form</button>
            <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
    </nav>
);

// -----------------------------------------------
// VIEW PROFILE
const ProfileDisplay = ({ data, onEdit }) => (
    <div className="profile-display-card">
        <h2>Personal Biodata</h2>

        <div className="profile-details">
            <p><strong>Name:</strong> {data.fullName}</p>
            <p><strong>DOB:</strong> {data.dob}</p>
            <p><strong>Address:</strong> {data.address}</p>
            <p><strong>Occupation:</strong> {data.occupation}</p>
            <p><strong>Created:</strong> {data.createdDate}</p>
            <p><strong>Last Updated:</strong> {data.lastUpdated}</p>
        </div>

        <button className="btn-edit" onClick={onEdit}>Edit Profile</button>
    </div>
);

// -----------------------------------------------
// CREATE/EDIT FORM
const ProfileForm = ({ data, onChange, onSubmit, isEditing, onCancel }) => (
    <div className="profile-form-card">
        <h2>{isEditing ? "Edit Your Biodata" : "Enter Your Biodata"}</h2>

        <form onSubmit={onSubmit}>
            <input 
                name="fullName"
                type="text"
                placeholder="Full Name"
                value={data.fullName || ""}
                onChange={onChange}
                required
            />
            <input 
                name="dob"
                type="date"
                value={data.dob || ""}
                onChange={onChange}
                required
            />
            <input 
                name="occupation"
                type="text"
                placeholder="Occupation"
                value={data.occupation || ""}
                onChange={onChange}
                required
            />
            <textarea
                name="address"
                placeholder="Address"
                value={data.address || ""}
                onChange={onChange}
                required
            />

            <div className="form-actions">
                <button type="submit" className="btn-save">
                    {isEditing ? "Update" : "Save"}
                </button>

                {onCancel && (
                    <button type="button" className="btn-cancel" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    </div>
);

export default Home;
