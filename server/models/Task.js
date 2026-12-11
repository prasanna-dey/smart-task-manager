import mongoose from "mongoose";

export const CATEGORIES = ["Study", "Work", "Personal", "Health", "Finance", "Other"];

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    category: { type: String, enum: CATEGORIES, default: "Other" },
    deadline: { type: Date },
    completedAt: { type: Date },
    aiReason: { type: String, default: "" },
    owner: { type: String, required: true, index: true },
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);