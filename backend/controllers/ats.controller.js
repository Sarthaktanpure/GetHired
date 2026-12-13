
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const { uploadFromBuffer } = require("../utils/cloudinary.js");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

module.exports.atsScoreController = async (req, res) => {
    try {
        const jd = req.body.jd;
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                message: "Please upload the resume"
            });
        }

        if (!jd) {
            return res.status(400).json({
                message: "Please provide Job Description"
            });
        }

        // Read PDF from memory
        const pdfData = file.buffer;

        // Convert PDF into Base64
        const base64 = pdfData.toString("base64");

        // Gemini prompt
        const prompt = `
            You are an ATS Resume Analyzer.

            Analyze the uploaded resume against this Job Description:

            ${jd}

            Return JSON containing:
            atsScore (out of 100),
            matchedKeywords,
            missingKeywords,
            strengths,
            weaknesses,
            suggestions.

            Give honest and realistic feedback.
        `;

        // Send PDF and JD to Gemini
        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: [
                {
                    inlineData: {
                        mimeType: "application/pdf",
                        data: base64
                    }
                },
                {
                    text: prompt
                }
            ],
            config: {
                responseMimeType: "application/json"
            }
        });

        // Convert response into JSON
        const result = JSON.parse(response.text);

        return res.status(200).json({
            success: true,
            message: "ATS Analysis Successful",
            result
        });

    } catch (error) {
        console.log("ATS Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
