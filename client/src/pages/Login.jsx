import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import "./../styles/Register.css"; 
import facebook from "../assets/facebook.png";
import google from "../assets/google.png";
import apple from "../assets/apple.png";
import Navbar from "../components/Navbar";
import "./../styles/Login.css"

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      toast.success("Login successful ");
      navigate("/dashboard"); 
    } catch (err) {
      toast.error(err.response?.data?.msg || "Invalid credentials ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="register-container">
        <div className="register-card">
          <h2 className="register-title">Login</h2>
          <p className="register-subtitle">
            Welcome back! Sign in using your <br /> social account or email to continue us
          </p>

          {/* Social login icons */}
          <div className="social-icons">
            <img src={facebook} alt="Facebook" />
            <img src={google} alt="Google" />
            <img src={apple} alt="Apple" />
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="login-register-form">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button type="submit" className="login-register-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
