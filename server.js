const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const adminOnly = require("./middleware/adminMiddleware");

dotenv.config();
require("dotenv").config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.send("Authentication API is running");
});

app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "You accessed protected data!",
    user: req.user,
  });
});

app.get("/api/admin", protect, adminOnly, (req, res) => {
  res.json({
    message: "Welcome Admin 👑",
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});