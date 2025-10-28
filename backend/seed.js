import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/userModel.js";
import Lab from "./models/labModel.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/labwizdb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    // Clear old data
    await User.deleteMany({});
    await Lab.deleteMany({});

    // Hash password for all users
    const hashedPassword = await bcrypt.hash("123456", 10);

    // Create users
    const users = [
      { name: "Joseph", email: "student1@college.edu", password: hashedPassword, role: "student", rollNo: "CS001" },
      { name: "Smith", email: "student2@college.edu", password: hashedPassword, role: "student", rollNo: "CS002" },
      { name: "Dr. Jagan", email: "faculty1@college.edu", password: hashedPassword, role: "faculty" },
    ];

    const createdUsers = await User.insertMany(users);

    // Find faculty to assign labs
    const faculty = createdUsers.find((u) => u.role === "faculty");

    // Seed labs and assign faculty
    const labs = [
      {
        name: "Computer Programming Lab",
        code: "CSE101",
        year: 2025,
        semester: 1,
        faculty: faculty._id,
        totalExperiments: 2,
        experiments: [
          {
            title: "Experiment 1: Variables",
            description: "Learn variables in C",
            keypoints: "Data types, initialization",
            viva: "What is a variable?",
          },
          {
            title: "Experiment 2: Loops",
            description: "Learn loops in C",
            keypoints: "For, while loops",
            viva: "Explain for loop",
          },
        ],
      },
      {
        name: "Data Structures Lab",
        code: "CSE102",
        year: 2025,
        semester: 1,
        faculty: faculty._id,
        totalExperiments: 2,
        experiments: [
          {
            title: "Experiment 1: Arrays",
            description: "Learn array implementation",
            keypoints: "Declaration, traversal",
            viva: "What is an array?",
          },
          {
            title: "Experiment 2: Linked List",
            description: "Learn linked list",
            keypoints: "Node, pointer, traversal",
            viva: "Difference between array and linked list?",
          },
        ],
      },
    ];

    await Lab.insertMany(labs);

    console.log("✅ Seeded MongoDB successfully with users and labs");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
};

seedData();
