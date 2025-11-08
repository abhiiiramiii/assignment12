const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Resume = require("./models/resume");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Correct MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/mydb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

// ✅ GET Resume Data
app.get("/api/resume", async (req, res) => {
  try {
    const resume = await Resume.findOne({});
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Start Express Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
