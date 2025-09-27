import mongoose from "mongoose";

//  Base Schema (common fields for all roles)
const BaseSchema = new mongoose.Schema(
  {
    name: { type: String },
    phone: { type: String },
    email: { type: String, unique: true },
    address: { type: String },
    password: { type: String, default: null },
    city: { type: String },
    state: { type: String },
    service: { type: Boolean, default: true },
    role: {
      type: String,
      enum: ["director", "teacher", "student"],
    },
    gender: {
      type: String,
      enum: ["male", "female", "others"],
    },
    dob: { type: Date },

    // login otp fields
    otp: { type: String, default: null },
    otpExpiry: { type: Date, default: null },

    // forgot password otp fields
    resetOtp: { type: String, default: null },
    resetOtpExpiry: { type: Date, default: null },
  },
  {
    timestamps: true,
    discriminatorKey: "role",
    collection: process.env.MONGODB_USER_COLLECTION || "users",
  }
);

//  Base User Model
const User = mongoose.model(
  process.env.MONGODB_USER_COLLECTION || "users",
  BaseSchema
);

//  Director Schema
const DirectorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  gender: { type: String, required: true, enum: ["male", "female", "others"] },
  dob: { type: Date, required: true },
  graduation: { type: String, required: true },
  postGraduation: { type: String, default: null },
});

//  Teacher Schema
const TeacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  gender: { type: String, required: true, enum: ["male", "female", "others"] },
  dob: { type: Date, required: true },
  id: { type: String, required: true },
  zipCode: { type: String, required: true },
  graduation: { type: String, required: true },
  postGraduation: { type: String, default: null },
  mainSubject: { type: String, required: true },
  otherSubjects: { type: [String], default: [] },
  joiningDate: { type: Date, required: true },
  experience: { type: String, required: true },
  photo: { type: String, required: true },
  aadharCard: { type: String, required: true },
  tenthMarksheet: { type: String, required: true }, // Cloudinary URL
  twelfthMarksheet: { type: String, required: true }, // Cloudinary URL
  graduationMarksheet: { type: String, required: true }, // Cloudinary URL
  postGraduationMarksheet: { type: String, required: true }, // Cloudinary URL
});

//  Student Schema
const StudentSchema = new mongoose.Schema({
  // Only keep minimal fields for admission request
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dob: { type: Date, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  gender: { type: String, required: true, enum: ["male", "female", "others"] },
  previousSchool: { type: String },
  parentName: { type: String, required: true },
  parentContact: { type: String, required: true },

  // Admission Status
  admissionStatus: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
});

//  Discriminators
const Director = User.discriminator("director", DirectorSchema);
const Teacher = User.discriminator("teacher", TeacherSchema);
const Student = User.discriminator("student", StudentSchema);

export { User, Director, Teacher, Student };
