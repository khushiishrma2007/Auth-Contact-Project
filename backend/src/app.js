const express = require("express");
const cors = require("cors");

const authRoutes = require("./modules/auth/auth.routes");
const contactRoutes = require("./modules/contact/contact.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

module.exports = app;