const { GoogleGenerativeAI } = require("@google/generative-ai");
const jwt = require("jsonwebtoken");
const PDFDocument = require("pdfkit");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Controller: Generate Monthly Report PDF
const getMonthlyReport = async (req, res) => {
  try {
    // -----------------------------
    // 1) AUTH VALIDATION
    // -----------------------------
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Authorization token missing or invalid!" });
    }

    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);
    } catch (err) {
      return res.status(403).json({ error: "Invalid or expired token!" });
    }

    const userId = decoded.userId;
    const { month } = req.query;

    if (month === undefined || isNaN(month) || month < 0 || month > 11) {
      return res.status(400).json({ error: "Invalid month. Use 0-11" });
    }

    // -----------------------------
    // 2) FETCH USER DATA
    // -----------------------------
    const User = require("../models/user.js");
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ error: "User not found" });

    const monthLog = user.foodLogs.monthlyLogs.find(
      (log) => log.month === parseInt(month)
    );

    if (!monthLog || !monthLog.dailyEntries.length) {
      return res.status(200).json({ message: "No data for this month" });
    }

    const totalCalories = monthLog.dailyEntries.reduce((s, e) => s + (e.calories || 0), 0);
    const totalProtein = monthLog.dailyEntries.reduce((s, e) => s + (e.protein || 0), 0);
    const totalCarbs = monthLog.dailyEntries.reduce((s, e) => s + (e.carbs || 0), 0);
    const totalFats = monthLog.dailyEntries.reduce((s, e) => s + (e.fats || 0), 0);
    const daysLogged = monthLog.dailyEntries.length;

    // -----------------------------
    // 3) GET AI REPORT (fallback safe)
    // -----------------------------
    let report = {
      overview: `Monthly summary for ${daysLogged} days.`,
      recommendations: "Maintain balanced intake.",
      highConsumption: "None",
      lowConsumption: "None",
    };

    try {
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-lite",
      });

      const prompt = `
Generate a monthly nutrition report summary based on:
Calories: ${totalCalories}
Protein: ${totalProtein}
Carbs: ${totalCarbs}
Fats: ${totalFats}
Days Logged: ${daysLogged}

Return ONLY JSON:
{
"overview": "",
"recommendations": "",
"highConsumption": "",
"lowConsumption": ""
}
`;

      const result = await model.generateContent(prompt);
      const raw = result.response.text().replace(/```json|```/g, "").trim();
      report = JSON.parse(raw);
    } catch (err) {
      console.log("Gemini fallback used:", err.message);
    }

    // -----------------------------
    // 4) GENERATE PDF (NO LATEX)
    // -----------------------------
    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="monthly_report_${parseInt(month) + 1}.pdf"`
    );

    doc.pipe(res);

    // Title
    doc.fontSize(24).text("Monthly Nutrition Report", { align: "center" });
    doc.moveDown();

    doc.fontSize(16).text(`Month: ${parseInt(month) + 1}`);
    doc.moveDown();

    // Overview
    doc.fontSize(14).text("Overview:", { underline: true });
    doc.text(report.overview);
    doc.moveDown();

    // Recommendations
    doc.text("Recommendations:", { underline: true });
    doc.text(report.recommendations);
    doc.moveDown();

    // High
    doc.text("High Consumption:", { underline: true });
    doc.text(report.highConsumption);
    doc.moveDown();

    // Low
    doc.text("Low Consumption:", { underline: true });
    doc.text(report.lowConsumption);
    doc.moveDown();

    // Macro Summary Table
    doc.fontSize(14).text("Macronutrient Summary:", { underline: true });
    doc.fontSize(12);
    doc.text(`Total Calories: ${totalCalories}`);
    doc.text(`Total Protein: ${totalProtein} g`);
    doc.text(`Total Carbs: ${totalCarbs} g`);
    doc.text(`Total Fats: ${totalFats} g`);
    doc.moveDown();

    // Daily Log Table (simple)
    doc.fontSize(14).text("Daily Calorie Log:", { underline: true });
    doc.fontSize(12);

    monthLog.dailyEntries.forEach((entry, index) => {
      doc.text(`Day ${index + 1}: ${entry.calories} kcal`);
    });

    doc.end(); // Finish PDF stream

  } catch (error) {
    console.error("Error in getMonthlyReport:", error);
    res.status(500).json({
      error: "Failed to generate report",
      details: error.message,
    });
  }
};

module.exports = { getMonthlyReport };
