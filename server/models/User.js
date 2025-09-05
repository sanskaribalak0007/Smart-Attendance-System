import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },   // name → username
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  resetPasswordToken: String,
  resetPasswordExpire: Date
});

export default mongoose.model("User", userSchema);
