import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js"; // Ensure your db.js file is in the 'config' folder
import authRoutes from "./routes/authRoutes.js"; // Import authentication routes
import studentRoutes from "./routes/studentRoutes.js"; // Import student routes
import path from 'path'; // Import Node.js 'path' module

dotenv.config(); // Load environment variables from .env file
connectDB(); // Establish MongoDB connection

const app = express();

// Middlewares
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies (for non-file data)

// --- CRITICAL: Middleware to serve static files is configured here! ---
// This allows files stored in the 'uploads' folder to be accessible via a URL.
// For example, if 'my_photo.jpg' is in 'backend/uploads/',
// it can be accessed from 'http://localhost:5000/uploads/my_photo.jpg'.
const __dirname = path.resolve(); // Gets the current working directory for ES Modules
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); 
// --------------------------------------------------------------------

// Basic root route
app.get("/", (req, res) => {
  res.send("🎉 Backend is working fine!");
});

// Routes
app.use("/api/auth", authRoutes); // Authentication routes
app.use("/api/students", studentRoutes); // Student registration and profile routes

const PORT = process.env.PORT || 5000;

// Start the server on the specified port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
