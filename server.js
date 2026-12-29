const express = require("express");
const app = express();

app.use(express.json());

const scans = [];

app.get("/", (req, res) => {
  res.json({ status: "MISFITZ BACKEND ONLINE" });
});

app.post("/api/scan", (req, res) => {
  const { playerId, consent } = req.body;

  if (!playerId || consent !== true) {
    return res.status(400).json({
      error: "Player ID and consent required"
    });
  }

  const scan = {
    id: "MZ-" + Date.now(),
    playerId,
    status: "REGISTERED",
    createdAt: new Date().toISOString()
  };

  scans.push(scan);
  res.json({ success: true, scan });
});

app.get("/api/scans", (req, res) => {
  res.json(scans);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("MISFITZ backend running on " + PORT);
});
