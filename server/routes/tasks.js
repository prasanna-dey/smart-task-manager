import { Router } from "express";
import Task from "../models/Task.js";
import { analyzeTask } from "../services/ai.js";
import { requireVisitor } from "../middleware/visitor.js";
import { aiLimiter } from "../middleware/limiter.js";

const router = Router();
router.use(requireVisitor);

const findOwn = (req) =>
  Task.findOne({ _id: req.params.id, owner: req.visitorId });

// READ (only this visitor's tasks)
router.get("/", async (req, res) => {
  const tasks = await Task.find({ owner: req.visitorId }).sort({ createdAt: -1 });
  res.json(tasks);
});

// CREATE (with AI analysis)
router.post("/", aiLimiter, async (req, res) => {
  const { title, description } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }
  const ai = await analyzeTask({ title, description });
  const task = await Task.create({
    title: title.trim(),
    description,
    ...ai,
    owner: req.visitorId,
  });
  res.status(201).json(task);
});

// UPDATE (re-runs AI only when the title or description actually changed)
router.put("/:id", aiLimiter, async (req, res) => {
  const task = await findOwn(req);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const { title, description, status } = req.body;
  const textChanged =
    (title !== undefined && title.trim() !== task.title) ||
    (description !== undefined && description !== task.description);

  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description;
    if (status !== undefined) {
      task.status = status;
      // remember when the task was finished, clear it if it is reopened
      task.completedAt = status === "done" ? task.completedAt || new Date() : undefined;
    }

  if (textChanged) {
    const ai = await analyzeTask(task);
    // fallback result has no deadline, so keep old values if AI failed
    if (ai.deadline) Object.assign(task, ai);
  }

  await task.save();
  res.json(task);
});

// RE-ANALYZE with AI
router.post("/:id/reanalyze", aiLimiter, async (req, res) => {
  const task = await findOwn(req);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  const ai = await analyzeTask(task);
  if (!ai.deadline) {
    return res
      .status(503)
      .json({ message: "AI is unavailable right now. Please try again later." });
  }
  Object.assign(task, ai);
  await task.save();
  res.json(task);
});

// DELETE
router.delete("/:id", async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.visitorId,
  });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json({ message: "Task deleted" });
});

export default router;