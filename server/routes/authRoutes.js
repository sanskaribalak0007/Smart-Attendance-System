// server/routes/authRoutes.js
import express from "express";
import {
  register,
  login,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";

const router = express.Router();

// Routes
router.post("/register", register);           // User Registration
router.post("/login", login);                 // User Login
router.post("/forgot-password", forgotPassword); // Forgot Password (send email)
router.post("/reset-password/:token", resetPassword); // Reset Password

export default router;
