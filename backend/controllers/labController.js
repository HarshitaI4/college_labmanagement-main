import User from "../models/userModel.js";

// Get labs for logged-in faculty
export const getFacultyLabs = async (req, res) => {
  try {
    const facultyId = req.user.id; // authMiddleware adds req.user
    const faculty = await User.findById(facultyId).select("labs role");

    if (!faculty || faculty.role !== "faculty") {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(faculty.labs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all students (for logged-in faculty)
export const getStudentsForFaculty = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("name email rollNo labs");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
