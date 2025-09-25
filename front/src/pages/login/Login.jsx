import React, { useState, useEffect } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, clearError } from "../../redux/slice/authSlice";
import Loading from "../../components/Loading";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { status, error, isAuthenticated } = useSelector((state) => state.auth);
  const isLoading = status === 'loading';

  // Agar foydalanuvchi allaqachon tizimga kirgan bo'lsa, home sahifasiga yo'naltirish
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  // Error ni tozalash
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      return;
    }

    try {
      const result = await dispatch(loginUser({ email, password })).unwrap();
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  if (isLoading) {
    return <Loading message="Tizimga kirilmoqda..." />;
  }

  return (
    <div className="login">
      <div className="loginClass">
        <span className="kirish">Kirish</span>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email manzilingizni kiriting"
            value={email}
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
            required
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="Parolingizni kiriting"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Yuklanmoqda..." : "Kirish"}
          </button>
          {error && <span className="error" style={{ color: 'red' }}>{error}</span>}
        </form>
        <hr />
        <div className="signin">
          <Link to="/signup">Ro'yxatdan o'tish</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
