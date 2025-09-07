import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Store your API key securely (DO NOT expose on frontend)
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!OPENROUTER_API_KEY) {
      return res.status(500).json({ reply: "Server is missing OPENROUTER_API_KEY" });
    }

    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ reply: "Invalid or empty message" });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:3000", // replace with your site if hosted
        "X-Title": "My Chatbot",
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-r1:free",
        messages: [{ role: "user", content: userMessage }],
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("OpenRouter error:", response.status, text);
      return res.status(502).json({ reply: "Upstream API error" });
    }

    const data = await response.json();

    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ reply: "Malformed response from model" });
    }

    res.json({ reply: content });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ reply: "❌ Error connecting to API" });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});
