const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

console.log("Task routes loaded successfully");

// CREATE TASK - POST
router.post("/", async (req, res) => {
    try {
        const newTask = new Task({
            title: req.body.title,
            description: req.body.description
        });

        const savedTask = await newTask.save();

        res.status(201).json({
            message: "Task created successfully",
            task: savedTask
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET ALL TASKS - GET
router.get("/", async (req, res) => {
    console.log("GET TASKS ROUTE REACHED");
    try {
        const tasks = await Task.find();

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
router.put("/:id", async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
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
        const deletedTask = await Task.findByIdAndDelete(req.params.id);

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