import { useEffect, useState } from "react";
import { Loader2, Inbox } from "lucide-react";
import * as api from "../api";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";
import Stats from "./Stats";

const filters = [
  { key: "all", label: "All" },
  { key: "todo", label: "To do" },
  { key: "done", label: "Done" },
];

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    api
      .getTasks()
      .then(setTasks)
      .catch(() => setError("Could not load tasks. Is the backend running?"))
      .finally(() => setLoading(false));
  }, []);

  const replaceTask = (updated) =>
    setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));

  const addTask = async (data) => {
    try {
      const task = await api.createTask(data);
      setTasks((prev) => [task, ...prev]);
      setError("");
      return true;
    } catch {
      setError("Could not add task.");
      return false;
    }
  };

  const toggleTask = async (task) => {
    const status = task.status === "done" ? "todo" : "done";
    try {
      replaceTask(await api.updateTask(task._id, { status }));
    } catch {
      setError("Could not update task.");
    }
  };

  const editTask = async (id, data) => {
    try {
      replaceTask(await api.updateTask(id, data));
      setError("");
      return true;
    } catch {
      setError("Could not save changes.");
      return false;
    }
  };

  const removeTask = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError("Could not delete task.");
    }
  };

  const reanalyze = async (id) => {
    try {
      replaceTask(await api.reanalyzeTask(id));
    } catch {
      setError("AI re-analysis failed.");
    }
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "done").length;
  const highPending = tasks.filter(
    (t) => t.priority === "high" && t.status !== "done"
  ).length;

  const visible = tasks.filter((t) => {
    if (filter === "done") return t.status === "done";
    if (filter === "todo") return t.status !== "done";
    return true;
  });

  const counts = { all: total, todo: total - completed, done: completed };

  return (
    <main id="app" className="flex-1 w-full max-w-3xl mx-auto px-4 py-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Your Tasks</h2>
      <p className="text-slate-500 dark:text-slate-400 mt-1 mb-6">
        Add a task and let AI set its priority and deadline.
      </p>

      <Stats total={total} completed={completed} highPending={highPending} />

      <TaskForm onAdd={addTask} />

      {error && (
        <p className="mt-4 text-sm bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 rounded-xl px-4 py-3">
          {error}
        </p>
      )}

      <div className="mt-8 flex gap-2">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`text-sm font-medium px-4 py-1.5 rounded-full border transition-all duration-300 ${
              filter === key
                ? "bg-indigo-600 text-white border-indigo-600 shadow-[0_0_16px_rgba(79,70,229,0.5)]"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/60"
            }`}
          >
            {label} ({counts[key]})
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-4">
        {loading && (
          <div className="flex justify-center py-10 text-indigo-600 dark:text-indigo-400">
            <Loader2 className="animate-spin" size={28} />
          </div>
        )}

        {!loading && visible.length === 0 && !error && (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500">
            <Inbox className="mx-auto mb-2" size={36} />
            {tasks.length === 0
              ? "No tasks yet. Add your first one above."
              : "No tasks in this filter."}
          </div>
        )}

        {visible.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onToggle={toggleTask}
            onDelete={removeTask}
            onReanalyze={reanalyze}
            onEdit={editTask}
          />
        ))}
      </div>
    </main>
  );
}