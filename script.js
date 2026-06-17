import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const TOKEN = "8985190606:AAFEsIFBBV5yAF19aPQ-05TUrW95FL_bi3c";
const CHAT_ID = "8656590743";

app.post("/send", async (req, res) => {
  const text = req.body.message;

  await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: `📩 Новая предложка:\n\n${text}`
    })
  });

  res.sendStatus(200);
});

app.listen(3000, () => console.log("Server started"));