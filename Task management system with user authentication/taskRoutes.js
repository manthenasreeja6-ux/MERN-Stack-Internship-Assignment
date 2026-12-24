const express = require("express");
const router = express.Router();
console.log("CURRENT TASK ROUTES FILE:", __filename);
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");
console.log("Task routes loaded successfully");
router.use(authMiddleware);
router.use((req, res, next) => {
    console.log("TASK ROUTER RECEIVED:", req.method, req.originalUrl);
    next();
});
// CREATE TASK - POST
router.post("/", async (req, res) => {
    try {

        console.log("Authenticated User:", req.user);

        const newTask = new Task({
            title: req.body.title,
            description: req.body.description,
            user: req.user.id
        });

        const savedTask = await newTask.save();

        console.log("Saved Task:", savedTask);

        res.status(201).json({
            message: "Task created successfully",
            task: savedTask
        });

    } catch (error) {
        console.error("Create Task Error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});
// GET ALL TASKS - GET
router.get("/", async (req, res) => {
    console.log("GET TASKS ROUTE REACHED");
    try {
       const tasks = await Task.find({
    user: req.user.id
});
        res.status(200).json({
            message: "Tasks retrieved successfully",
            tasks: tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// UPDATE TASK - PUT
// UPDATE TASK - PUT
router.put("/:id", async (req, res) => {
    try {

        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title: req.body.title,
                description: req.body.description,
                completed: req.body.completed
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
// DELETE TASK - DELETE
router.delete("/:id", async (req, res) => {
    try {

        const deletedTask = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task: deletedTask
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
// EXPORT ROUTER
module.exports = router;