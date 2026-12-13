const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

module.exports = { ai };
