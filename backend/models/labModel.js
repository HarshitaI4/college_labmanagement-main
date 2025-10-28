import mongoose from "mongoose";

const experimentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  keypoints: String,
  viva: String,
});

const labSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  year: { type: Number, required: true },       // e.g., 2025
  semester: { type: Number, required: true },   // e.g., 1 or 2
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // faculty assigned
  totalExperiments: { type: Number, default: 0 },
  experiments: [experimentSchema],
});

const Lab = mongoose.model("Lab", labSchema);
export default Lab;
