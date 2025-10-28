import express from "express";
import { getFacultyLabs, getStudentsForFaculty } from "../controllers/labController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Only logged-in faculty can access their labs
router.get("/faculty", authMiddleware, getFacultyLabs);

// Only logged-in faculty can access student list
router.get("/students", authMiddleware, getStudentsForFaculty);

export default router;
