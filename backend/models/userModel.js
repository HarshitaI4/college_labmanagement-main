import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, required: true }, // "student" or "faculty"
  rollNo: { type: String }, // optional for faculty
}, { timestamps: true }); // added timestamps

const User = mongoose.model('User', userSchema);
export default User;
