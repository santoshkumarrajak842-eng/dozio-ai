import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env"),
});

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error("Origin not allowed by CORS"));
  },
}));

app.use(express.json({ limit: "20kb" }));

if (!process.env.GEMINI_API_KEY) {
  console.error("Gemini API key is missing.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.get("/", (req, res) => {
  res.json({
    message: "DOZIO AI Backend is running!",
  });
});

app.post("/api/message", async (req, res) => {
  try {
    const { prompt, messageType, tone, language } = req.body;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        error: "Please enter a message prompt.",
      });
    }

    if (prompt.length > 5000) {
      return res.status(400).json({
        error: "Prompt is too long.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
        Create a ${messageType || "professional message"}.
        Tone: ${tone || "Professional"}.
        Language: ${language || "English"}.
        User request: ${prompt.trim()}
      `,
    });

    res.json({
      success: true,
      result: response.text,
    });

  } catch (error) {
    console.error("AI generation failed:", error.message);

    res.status(500).json({
      error: "AI generation failed. Please try again.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DOZIO AI Backend running on port ${PORT}`);
});