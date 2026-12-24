const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./models/config/db");

dotenv.config();

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// JSON Middleware
app.use(express.json());

// Test Route
app.get("/test", (req, res) => {
    res.status(200).json({
        message: "Server test successful!"
    });
});

// Import routes
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");

// Authentication APIs
app.use("/api/auth", authRoutes);

// Task APIs
app.use("/api/tasks", taskRoutes);

// Home Route
app.get("/", (req, res) => {
    res.status(200).send("Week 2 MERN Assignment API is Running!");
});

// Connect MongoDB
connectDB();

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});