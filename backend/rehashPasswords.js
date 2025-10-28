import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/userModel.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/yourDB";

const rehashPasswords = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    const users = await User.find();
    for (const user of users) {
      // Skip already hashed passwords
      if (!user.password.startsWith("$2a$")) {
        const hashed = await bcrypt.hash(user.password, 10);
        user.password = hashed;
        await user.save();
        console.log(`Password hashed for: ${user.email}`);
      }
    }

    console.log("All passwords hashed successfully");
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
};

rehashPasswords();
