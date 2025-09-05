// models/Student.js
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  gender: { type: String, required: true },
  branch: { type: String, required: true },
  
  studentPhoto: { type: String, default: null }, 
  signature: { type: String, default: null }, 
  
  email: { type: String, required: true, unique: true, lowercase: true }, 
  phone: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
  pincode: { type: String, required: true },
  program: { type: String, required: true },
  batch: { type: Number, required: true },
  gpa: { type: Number, required: true, min: 0, max: 4 }, 
  enrollmentDate: { type: String, required: true }, 
  notes: { type: String },
  
  // *** New fields: rollNo and universityRollNo ***
  rollNo: { type: String, unique: true, sparse: true }, // College Roll No
  universityRollNo: { type: String, unique: true, sparse: true }, // University Roll No
  // 'unique: true, sparse: true' ensures that only documents which have these fields
  // must have unique values for them. If the field is not present, it won't trigger the unique constraint.
  
  submissionDate: { type: Date, default: Date.now } 
}, {
  timestamps: true 
});

export default mongoose.model("Student", studentSchema);
