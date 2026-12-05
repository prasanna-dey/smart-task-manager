import { analyzeTask } from "../services/ai.js";
import { Router } from "express";
import Task from "../models/Task.js";

const router = Router();

// READ all
router.get("/", async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

// CREATE (with AI analysis)
router.post("/", async (req, res) => {
  const { title, description } = req.body;
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }
  const ai = await analyzeTask({ title, description });
  const task = await Task.create({ title, description, ...ai });
  res.status(201).json(task);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json(task);
});

// RE-ANALYZE with AI
router.post("/:id/reanalyze", async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  Object.assign(task, await analyzeTask(task));
  await task.save();
  res.json(task);
});

// DELETE
router.delete("/:id", async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json({ message: "Task deleted" });
});

export default router;