import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) {
    return <div className="profile-loading">Yuklanmoqda...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>Profil</h1>
          <button onClick={handleLogout} className="logout-btn">
            Chiqish
          </button>
        </div>

        <div className="profile-content">
          <div className="profile-info">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
            </div>
            
            <div className="profile-details">
              <h2>{user.name} {user.lastName}</h2>
              <p className="profile-email">{user.email}</p>
              <p className="profile-role">
                {user.email === "admin@gmail.com" ? "Administrator" : "Foydalanuvchi"}
              </p>
            </div>
          </div>

          <div className="profile-actions">
            <div className="action-card">
              <h3>Buyurtmalar</h3>
              <p>Buyurtmalar tarixini ko'ring</p>
              <button className="action-btn">Ko'rish</button>
            </div>

            <div className="action-card">
              <h3>Sevimli mahsulotlar</h3>
              <p>Yoqtirgan mahsulotlaringizni ko'ring</p>
              <button 
                className="action-btn"
                onClick={() => navigate("/wishlist")}
              >
                Ko'rish
              </button>
            </div>

            <div className="action-card">
              <h3>Savat</h3>
              <p>Savatdagi mahsulotlarni ko'ring</p>
              <button 
                className="action-btn"
                onClick={() => navigate("/cart")}
              >
                Ko'rish
              </button>
            </div>

            {user.email === "admin@gmail.com" && (
              <div className="action-card admin-card">
                <h3>Admin Panel</h3>
                <p>Mahsulotlarni boshqaring</p>
                <button 
                  className="action-btn admin-btn"
                  onClick={() => navigate("/admin")}
                >
                  Boshqarish
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
