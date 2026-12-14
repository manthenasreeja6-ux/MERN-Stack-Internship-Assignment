const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.get("/test", (req, res) => {
    res.status(200).json({
        message: "Server test successful!"
    });
});

// Middleware
app.use(express.json());

// Import task routes
const taskRoutes = require("./routes/taskRoutes");

// Connect task APIs
app.use("/api/tasks", taskRoutes);

// Home route
app.get("/", (req, res) => {
    res.status(200).send("Week 2 MERN Assignment API is Running!");
});

// Connect to MongoDB
connectDB();

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});