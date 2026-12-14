import React, { useEffect, useState } from "react";
import ProfileForm from "../components/ProfileForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate(); // 👈 for redirect

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("User not logged in.");
      return;
    }

    axios
      .get("http://localhost:3000/api/user", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch profile. Please login again.");
      });
  }, []);

  const handleUpdate = (formData) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("No token found. Login again.");
      return;
    }

    axios
      .put("http://localhost:3000/api/user", formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(() => {
        alert("Profile updated successfully!");
        navigate("/"); // 👈 Redirect to Home/Menu
      })
      .catch((err) => {
        console.error(err);
        alert("Update failed: " + (err.response?.data?.message || err.message));
      });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Profile</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {user && <ProfileForm user={user} onUpdate={handleUpdate} />}
    </div>
  );
};

export default ProfilePage;
