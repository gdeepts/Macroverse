require("dotenv").config();
const axios = require("axios");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//SIGN-UP
exports.usersSignup = async (req, res) => {
  const {is_subscribed=false,email, password,credits=0 } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(
      password,
      parseInt(process.env.SALTROUNDS)
    ); // FIX: `parseInt()`
    const newUser = new User({
      is_subscribed,
      email,
      password: hashedPassword,
      credits
    });

    await newUser.save();
    res.status(201).json({ message: `${email} registered successfully` });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

//LOGIN
exports.usersLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id},
      process.env.JWT_SECRET_TOKEN
    );

    res.json({
      message: `${user.email} logged in successful`,
      jwtToken: token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Backend: controllers/userAuth.js
  // GET USER PROFILE
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user.userId; // From JWT middleware
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.json({
      email: user.email,
      credits: user.credits || 0,
      foodLogs: user.foodLogs || { monthlyLogs: [] }
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Add this to the end of the file
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user.userId; // From JWT middleware
    const User = require('../models/user');
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.json({
      email: user.email,
      credits: user.credits || 0,
      foodLogs: user.foodLogs || { monthlyLogs: [] }
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};