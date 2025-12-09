const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function test() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-lite", // ✅ valid, supports images & text
    });

    const result = await model.generateContent("Say hi in one short sentence.");
    console.log("SUCCESS:", result.response.text());
  } catch (err) {
    console.error("ERROR:", err);
  }
}

test();
