import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

// Signup
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role, rollNo } = req.body;

    // Ensure email is trimmed and lowercase
    const normalizedEmail = email.trim().toLowerCase();

    // Check if user already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      console.log("❌ Signup failed: Email already exists:", normalizedEmail);
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role,
      rollNo,
    });

    await newUser.save();
    console.log("✅ Signup successful:", normalizedEmail);
    res.status(201).json({ message: "User created successfully", user: newUser });
  } catch (err) {
    console.error("❌ Signup error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("🔹 Login attempt:", { email, password });

    const normalizedEmail = email.trim().toLowerCase();

    // Find user
    const user = await User.findOne({ email: normalizedEmail });
    console.log("🔹 User found in DB:", user ? user.email : null);

    if (!user) {
      console.log("❌ Login failed: User not found");
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("🔹 Password match result:", isMatch);

    if (!isMatch) {
      console.log("❌ Login failed: Password mismatch");
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
    console.log("✅ Login successful:", normalizedEmail);

    res.json({ token, name: user.name, role: user.role });
  } catch (err) {
    console.error("❌ Login error:", err.message);
    res.status(500).json({ message: err.message });
  }
};

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error("❌ Get users error:", err.message);
    res.status(500).json({ message: err.message });
  }
};
