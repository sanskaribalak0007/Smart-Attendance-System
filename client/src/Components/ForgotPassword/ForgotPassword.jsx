import React, { useState } from "react";
import "./ForgotPassword.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios.js"; // axios instance import

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email!");
      return;
    }

    try {
      // Backend API call
      const res = await API.post("/forgot-password", { email });

      if (res.data.message) {
        toast.success(res.data.message); // backend se jo message aayega
      }

      setEmail("");

      // 4 second baad login page pe redirect
      setTimeout(() => {
        navigate("/"); // login route
      }, 4000);
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data.message) {
        toast.error(err.response.data.message); // backend error message
      } else {
        toast.error("Something went wrong!");
      }
    }
  };

  return (
    <div className="forgot-container">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
      <div className="forgot-box">
        <h2>Forgot Password</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Send Reset Link</button>
        </form>
      </div>
    </div>
  );
}
