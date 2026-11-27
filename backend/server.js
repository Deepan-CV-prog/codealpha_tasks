
const dns = require("node:dns");

// Use Google DNS for MongoDB Atlas SRV lookups
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const {
  redirectUrl
} = require("./controllers/urlController");

const urlRoutes = require("./routes/urlRoutes");

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

// API routes
app.use("/api/urls", urlRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "LinkLite URL Shortener API is running"
  });
});

// Redirect route
app.get("/:code", redirectUrl);

// Start server after database connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

startServer();
