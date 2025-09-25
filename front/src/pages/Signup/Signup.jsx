import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Signup.css'
import { authAPI } from "../../api/services";

function Signup() {
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userData = { name, lastName, email, password };

    try {
      await authAPI.register(userData);
      alert("Ro'yxatdan o'tish muvaffaqiyatli!");
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || error.message || "Ro'yxatdan o'tishda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup">
      <h2>Ro'yxatdan o'tish</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ism"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={loading}
        />
        <input
          type="text"
          placeholder="Familiya"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
          disabled={loading}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value.toLowerCase())} 
          required
          disabled={loading}
        />
        <input
          type="password"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Yuklanmoqda..." : "Ro'yxatdan o'tish"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
      <Link to="/login">Kirish</Link>
    </div>
  );
}

export default Signup;
