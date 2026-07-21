import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import User from "../models/User.mjs";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected");

    const adminExists = await User.findOne({
      email: "admin@gmail.com",
    });

    if (adminExists) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash(
      "admin123",
      10
    );

    const admin = await User.create({
      name: "Admin",

      email: "admin@gmail.com",

      password: hashedPassword,

      phone: "9999999999",

      address: "Chennai",

      role: "admin",
    });

    console.log(
      "Admin created successfully"
    );

    console.log(admin);

    process.exit();
  } catch (error) {
    console.log(error.message);

    process.exit(1);
  }
};

createAdmin();