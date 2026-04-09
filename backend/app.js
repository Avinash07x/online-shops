const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

dotenv.config();

const app = express();

// ✅ middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ DB
mongoose
  .connect(process.env.DB_STRING)
  .then(() => console.log("✅ DB Connected"))
  .catch((err) => console.log(err));

// ✅ routes
const apiRouter = require("./router/api");
app.use("/api", apiRouter);

// ✅ STATIC FOLDER (MOST IMPORTANT 🔥)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ test route
app.get("/", (req, res) => {
  res.send("Server Running 🚀");
});

// ✅ error handler
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message,
  });
});

// ✅ start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 http://localhost:${PORT}`);
});