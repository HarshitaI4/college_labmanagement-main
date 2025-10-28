import express from "express";
import { createUser, loginUser, getUsers } from "../controllers/userController.js";

const router = express.Router();

// Async error handling middleware
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Signup route
router.post("/signup", asyncHandler(createUser));

// Login route
router.post("/login", asyncHandler(loginUser));

// Get all users route
router.get("/", asyncHandler(getUsers));

export default router;
