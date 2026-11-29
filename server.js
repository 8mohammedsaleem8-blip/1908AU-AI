import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// AI Reply Logic
app.post("/api/chat", (req, res) => {
  const msg = (req.body.message || "").toLowerCase();
  let reply = "Samajh gaya, batao aur kya karna hai?";

  if (msg.includes("hello") || msg.includes("hi") || msg.includes("salam") || msg.includes("assalam")) {
    reply = "Assalam-o-Alaikum! Main 1908 AI hu, batao kya help karu?";
  } else if (msg.includes("kaise ho") || msg.includes("how are you")) {
    reply = "Main bilkul mast hu! Tum sunao, kaise ho?";
  } else if (msg.includes("naam")) {
    reply = "Mera naam 1908 AI hai, tumhara dost.";
  } else if (msg.includes("kya kar") || msg.includes("kar sakte")) {
    reply = "Main tumse baat kar sakta hu, sawal jawab de sakta hu, aur tumhari help kar sakta hu.";
  } else if (msg.includes("bye") || msg.includes("allah hafiz")) {
    reply = "Allah Hafiz! Phir milte hain.";
  }

  res.json({ reply });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});