import express from "express";
import auth from "../middleware/auth.js";
import Task from "../models/Task.js";

const router = express.Router();

// @route GET /api/tasks
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// @route POST /api/tasks
router.post("/", auth, async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      dueDate,
      color,
      tags,
      repeat,
      activeDays,
      completed,
    } = req.body;

    const task = new Task({
      user: req.user.id,
      title,
      description: description || "",
      status: status || "todo",
      dueDate: dueDate || null,
      color: color || "#ffffff",   // ✅ default color
      tags: tags || [],
      repeat: repeat || "daily",
      activeDays: activeDays || [],
      completed: completed || false,
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// @route PUT /api/tasks/:id
router.put("/:id", auth, async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: "Task not found" });
    if (task.user.toString() !== req.user.id) return res.status(401).json({ msg: "Not authorized" });

    // ✅ updates all fields, including color
    task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.json(task);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// @route DELETE /api/tasks/:id
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: "Task not found" });
    if (task.user.toString() !== req.user.id) return res.status(401).json({ msg: "Not authorized" });

    await task.deleteOne();
    res.json({ msg: "Task removed" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

export default router;
