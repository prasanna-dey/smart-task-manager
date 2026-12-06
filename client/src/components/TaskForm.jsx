import { useState } from "react";
import { Plus, Loader2 } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500 transition";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    const ok = await onAdd({ title, description });
    setLoading(false);
    if (ok) {
      setTitle("");
      setDescription("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3"
    >
      <input
        className={inputClass}
        placeholder="What do you need to do?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className={inputClass}
        placeholder="Details (optional): deadline hints, size of the work..."
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button
        disabled={loading}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-all duration-300 hover:shadow-[0_0_22px_rgba(79,70,229,0.6)] disabled:opacity-60"
      >
        {loading ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
        {loading ? "AI is analyzing..." : "Add Task"}
      </button>
    </form>
  );
}