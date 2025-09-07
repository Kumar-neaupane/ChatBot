import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage || typeof userMessage !== "string") {
      return res.status(400).json({ reply: "Invalid or empty message" });
    }

    // Mock response for testing without API key
    const mockReplies = [
      "Hello! I'm Neupane AI, your helpful assistant. How can I help you today?",
      "That's an interesting question! Let me think about that...",
      "I understand what you're asking. Here's what I think...",
      "Thanks for your message! I'm here to help with any questions you have.",
      "Great question! Let me provide you with some helpful information."
    ];
    
    const randomReply = mockReplies[Math.floor(Math.random() * mockReplies.length)];
    
    // Simulate some delay like a real API
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    res.json({ reply: randomReply });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ reply: "❌ Error processing request" });
  }
});

app.listen(5000, () => {
  console.log("✅ Mock Server running on http://localhost:5000");
  console.log("ℹ️  This is a mock server for testing without API key");
});
