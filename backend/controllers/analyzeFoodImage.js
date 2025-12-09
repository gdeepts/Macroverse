const { GoogleGenerativeAI } = require("@google/generative-ai");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeFoodImage = async (req, res) => {
  try {
    console.log("📸 Received request for food analysis");
    console.log("File:", req.file ? "Present" : "Missing");
    console.log("Auth Header:", req.headers.authorization ? "Present" : "Missing");

    // 1) Basic validations
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ error: "Authorization token missing or invalid!" });
    }

    // 2) Verify JWT
    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
      console.log("Decoded JWT:", decoded);
    } catch (err) {
      return res
        .status(403)
        .json({ error: "Invalid or expired token!", details: err.message });
    }

    // 3) Use a CURRENT, supported Gemini model (2.5, not 1.5)
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite", // ✅ text+image, current
    });

    const prompt = `
      Analyze the food in this image and estimate its nutrients.
      Return ONLY a JSON object in this exact structure, with no extra text:

      {
        "macros": {
          "calories": number,
          "protein": number,
          "carbs": number,
          "fats": number
        },
        "micros": {
          "vitaminA": "string",
          "vitaminC": "string",
          "iron": "string",
          "calcium": "string"
        }
      }
    `;

    // 4) Call Gemini with prompt + image
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: req.file.buffer.toString("base64"),
          mimeType: req.file.mimetype,
        },
      },
    ]);

    const response = result.response;
    const rawText = response.text();
    console.log("⭐ Raw Gemini Output:", rawText);

    // 5) Clean & parse JSON
    let cleaned = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    let jsonOutput;
    try {
      jsonOutput = JSON.parse(cleaned);
    } catch (err) {
      console.error("❌ JSON parse failed:", err.message);
      return res.status(500).json({
        error: "Failed to parse Gemini response",
        details: err.message,
        raw: rawText,
      });
    }

    console.log("✅ Parsed Nutrient Data:", jsonOutput);

    // 6) Update user food logs
    const User = require("../models/user.js");
    const userId = decoded.userId;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentDate = now.toISOString().split("T")[0];

    // Ensure foodLogs structure exists
    if (!user.foodLogs) {
      user.foodLogs = { monthlyLogs: [] };
    }
    if (!Array.isArray(user.foodLogs.monthlyLogs)) {
      user.foodLogs.monthlyLogs = [];
    }

    let monthLog = user.foodLogs.monthlyLogs.find(
      (m) => m.month === currentMonth
    );

    if (!monthLog) {
      monthLog = { month: currentMonth, dailyEntries: [] };
      user.foodLogs.monthlyLogs.push(monthLog);
    }

    if (!Array.isArray(monthLog.dailyEntries)) {
      monthLog.dailyEntries = [];
    }

    let dailyEntry = monthLog.dailyEntries.find(
      (entry) =>
        new Date(entry.date).toISOString().split("T")[0] === currentDate
    );

    if (!dailyEntry) {
      dailyEntry = {
        date: now,
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
      };
      monthLog.dailyEntries.push(dailyEntry);
    }

    dailyEntry.calories += jsonOutput.macros?.calories || 0;
    dailyEntry.protein += jsonOutput.macros?.protein || 0;
    dailyEntry.carbs += jsonOutput.macros?.carbs || 0;
    dailyEntry.fats += jsonOutput.macros?.fats || 0;

    await user.save();

    // 7) Send response to frontend
    return res.status(200).json(jsonOutput);
  } catch (error) {
    console.error("🔥 Error in analyzeFoodImage:", error);

    // Pass Gemini-specific info to frontend if available
    return res.status(500).json({
      error: "Failed to analyze food image",
      details: error.message,
    });
  }
};

module.exports = { analyzeFoodImage };
