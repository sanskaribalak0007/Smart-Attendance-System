// ResetPassword.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios.js"; // Axios instance
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ResetPassword.css";
import image from '../../Image/expo.js';

const ResetPassword = () => {
  const { token } = useParams(); // token from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ password: "", confirmPassword: "" });
  const [validToken, setValidToken] = useState(true);
  const [loading, setLoading] = useState(false);

  // Optional: verify token frontend (backend se call)
  useEffect(() => {
    const verifyToken = async () => {
      try {
        // Agar tumhare backend me verify route nahi hai, ye step skip kar sakte ho
        // await API.get(`/verify-token/${token}`);
        setValidToken(true);
      } catch (err) {
        setValidToken(false);
        toast.error(err.response?.data?.message || "Token is invalid or expired");
      }
    };
    if (token) verifyToken();
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.password || !formData.confirmPassword) {
      toast.error("Both passwords are required.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post(`/reset-password/${token}`, formData);
      toast.success(res.data.message || "Password reset successfully!");
      setFormData({ password: "", confirmPassword: "" });

      // 4 sec baad login page redirect
      setTimeout(() => navigate("/login"), 4000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (!validToken) {
    return (
      <div className="reset-container">
        <ToastContainer position="top-right" autoClose={3000} />
        <div className="reset-right">
          <h2>Invalid or Expired Token</h2>
          <p>Please request a new password reset link.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reset-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="reset-left">
        <img src={image.student} alt="Reset Illustration" />
        <div className="overlay-text">
          <h1>Set New Password</h1>
          <p>Enter your new password below</p>
        </div>
      </div>
      <div className="reset-right">
        <div className="logo">
          <img src={image.logo} alt="Logo" />
        </div>
        <h2>Reset Your Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="password">New Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter new password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm new password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="reset-btn" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
