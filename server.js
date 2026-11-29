import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body ?? {};
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "AI is not connected yet. Add your API key to the server's .env file." });
    }
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Please enter a message." });
    }

    const safeHistory = Array.isArray(history)
      ? history.slice(-10).filter(x =>
          x && ["user", "assistant"].includes(x.role) &&
          typeof x.content === "string"
        )
      : [];

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.5",
        instructions: "You are 1908AU, a friendly, accurate personal AI assistant. Help in English, Hindi, or Urdu. Be clear and concise. Do not claim to have capabilities you do not have.",
        input: [...safeHistory, { role: "user", content: message.trim() }]
      })
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("AI provider error:", data);
      return res.status(502).json({ error: "The AI service could not answer just now. Please try again." });
    }

    const answer = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");

    res.json({ answer: answer || "I couldn't generate a text response. Please try again." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`1908AU AI running on port ${port}`));
