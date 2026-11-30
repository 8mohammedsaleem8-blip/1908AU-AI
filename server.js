const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  const userMsg = req.body.message || "";
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.json({ reply: "GEMINI_API_KEY not set" });
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Tum 1908 AI ho, ek funny aur helpful dost. User ne bola: ${userMsg}` }] }]
      })
    });
    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || ("Error: " + JSON.stringify(data));
    res.json({ reply });
  } catch (e) {
    console.error(e);
    res.json({ reply: "Server me error aa gaya, thodi der baad try karo" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on " + PORT));
