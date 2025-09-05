// server/routes/studentRoutes.js
import express from "express";
import multer from "multer";
import {
  registerStudent,
  checkStudentRegistration,
  getStudentProfile,
} from "../controllers/studentController.js";

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save uploaded files in /server/uploads folder
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Routes
router.post(
  "/register",
  upload.fields([
    { name: "studentPhoto", maxCount: 1 },
    { name: "signature", maxCount: 1 },
  ]),
  registerStudent
);

router.get("/check", checkStudentRegistration);

router.get("/profile", getStudentProfile);

export default router;
