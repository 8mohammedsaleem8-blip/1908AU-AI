const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  try {
    const userMsg = req.body.message || "";
    if (!userMsg) return res.json({ reply: "Bolo bhai, kya chahiye?" });

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return res.json({ reply: "GEMINI_API_KEY Render me nahi lagi hai." });

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Tum 1908 AI ho, ek dost jaisa helpful AI. User Hindi/Urdu/Hinglish me baat karta hai, usi style me jawab do. User: ${userMsg}` }] }]
      })
    });

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || ("Error: " + JSON.stringify(data?.error || data));
    res.json({ reply });
  } catch (e) {
    console.error(e);
    res.json({ reply: "Server me error aa gaya, thodi der baad try karo." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));
