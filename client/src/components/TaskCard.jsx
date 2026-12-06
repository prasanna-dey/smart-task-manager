import { useState } from "react";
import {
  Trash2,
  Sparkles,
  CalendarClock,
  CheckCircle2,
  Circle,
  Loader2,
  Pencil,
  Check,
  X,
} from "lucide-react";

const badge = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-green-100 text-green-700",
};

export default function TaskCard({ task, onToggle, onDelete, onReanalyze, onEdit }) {
  const [analyzing, setAnalyzing] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const done = task.status === "done";

  const handleReanalyze = async () => {
    setAnalyzing(true);
    await onReanalyze(task._id);
    setAnalyzing(false);
  };

  const startEdit = () => {
    setTitle(task.title);
    setDescription(task.description || "");
    setEditing(true);
  };

  const saveEdit = async () => {
    if (!title.trim()) return;
    setSaving(true);
    const ok = await onEdit(task._id, { title: title.trim(), description });
    setSaving(false);
    if (ok) setEditing(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task)}
          className="mt-0.5 text-indigo-600 hover:text-indigo-700"
          title="Mark done / undo"
        >
          {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
        </button>

        <div className="flex-1 min-w-0">
          {editing ? (
            <div className="space-y-2">
              <input
                className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="flex gap-2">
                <button
                  onClick={saveEdit}
                  disabled={saving}
                  className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg disabled:opacity-60"
                >
                  {saving ? <Loader2 className="animate-spin" size={14} /> : <Check size={14} />}
                  {saving ? "Saving & analyzing..." : "Save"}
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-medium px-3 py-1.5 rounded-lg"
                >
                  <X size={14} /> Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className={`font-semibold ${done ? "line-through text-slate-400" : "text-slate-800"}`}>
                {task.title}
              </h3>
              {task.description && (
                <p className="text-sm text-slate-500 mt-1">{task.description}</p>
              )}
            </>
          )}
        </div>

        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${badge[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span className="flex items-center gap-1.5">
          <CalendarClock size={16} />
          {task.deadline
            ? new Date(task.deadline).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "No deadline"}
        </span>

        <div className="flex gap-1">
          <button
            onClick={startEdit}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
            title="Edit"
          >
            <Pencil size={18} />
          </button>
          <button
            onClick={handleReanalyze}
            disabled={analyzing}
            className="p-2 rounded-lg hover:bg-indigo-50 text-indigo-600 disabled:opacity-60"
            title="Re-analyze with AI"
          >
            {analyzing ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-2 rounded-lg hover:bg-red-50 text-red-500"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {task.aiReason && (
        <p className="mt-3 text-xs bg-indigo-50 text-indigo-700 rounded-lg px-3 py-2 flex gap-2">
          <Sparkles size={14} className="shrink-0 mt-0.5" />
          {task.aiReason}
        </p>
      )}
    </div>
  );
}