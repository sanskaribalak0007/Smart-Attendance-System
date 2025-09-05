import React, { useState } from "react";
import "./Login.css";
import API from "../../api/axios"; // Import your Axios instance
import image from "../../Image/expo.js";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", { email, password });
      toast.success(res.data.message || "Login successful! 🎉");

      // Save token and user email in localStorage
      localStorage.setItem("token", res.data.token);
      const loggedInUserEmail = res.data.user.email; 
      if (loggedInUserEmail) {
          localStorage.setItem("userEmail", loggedInUserEmail); 
      }

      // *** New Logic: Check student registration status immediately after user login ***
      try {
        const studentRegistrationCheckResponse = await API.get(`/students/check-registration?email=${loggedInUserEmail}`, {
            baseURL: 'http://localhost:5000/api', // Override baseURL to access /api/students
        });

        // Debugging: Log backend response to console
        console.log("Student Registration Check Response:", studentRegistrationCheckCheckResponse.data);

        if (studentRegistrationCheckResponse.data && studentRegistrationCheckResponse.data.registered) {
          // If already registered as a student, navigate to dashboard
          toast.info("You are already registered as a student. Redirecting to dashboard.");
          setTimeout(() => {
            navigate("/dashboard");
          }, 1500);
        } else {
          // If not registered as a student, navigate to the student registration form
          toast.info("Your student registration is incomplete. Please fill out the form.");
          setTimeout(() => {
            navigate("/student"); // Updated: Consistent path for student registration form
          }, 1500);
        }
      } catch (studentCheckErr) {
        console.error("Error checking student registration status (from Login.jsx):", studentCheckErr);
        // Fallback: If student check fails, redirect to dashboard by default
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);
      }

    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed!");
      console.error("Login error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="container">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="left-section">
        <div className="bg-shape"></div>
        <img src={image.student} alt="Student" className="student-img" />
        <p className="footer-text">
          © 2025 All rights reserved <span className="brand">educationpro</span>
        </p>
      </div>
      <div className="right-section">
        <div className="logo">
          <span>Smart-Attendance-System</span>
        </div>
        <h2>Login</h2>
        <p className="subtitle">Enter your credentials to login to your account</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example.educationpro@gmail.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
              />
              <span className="toggle-password">👁</span>
            </div>
            <a href="/forgot-password" className="forgot-link">
              Forgot Password?
            </a>
          </div>
          <div className="form-remember">
            <input type="checkbox" id="remember" name="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>
          <button type="submit" className="btn-primary">
            Sign In
          </button>
          <p className="signup-text">
            Don't have an account? <a href="/register">Sign Up</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
