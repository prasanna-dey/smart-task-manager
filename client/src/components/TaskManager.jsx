import { useEffect, useState } from "react";
import { Loader2, Inbox } from "lucide-react";
import * as api from "../api";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getTasks()
      .then(setTasks)
      .catch(() => setError("Could not load tasks. Is the backend running?"))
      .finally(() => setLoading(false));
  }, []);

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
      const updated = await api.updateTask(task._id, { status });
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch {
      setError("Could not update task.");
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
      const updated = await api.reanalyzeTask(id);
      setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
    } catch {
      setError("AI re-analysis failed.");
    }
  };

  return (
    <main id="app" className="flex-1 w-full max-w-3xl mx-auto px-4 py-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-slate-900">Your Tasks</h2>
      <p className="text-slate-500 mt-1 mb-6">
        Add a task and let AI set its priority and deadline.
      </p>

      <TaskForm onAdd={addTask} />

      {error && (
        <p className="mt-4 text-sm bg-red-50 text-red-700 rounded-xl px-4 py-3">{error}</p>
      )}

      <div className="mt-8 space-y-4">
        {loading && (
          <div className="flex justify-center py-10 text-indigo-600">
            <Loader2 className="animate-spin" size={28} />
          </div>
        )}

        {!loading && tasks.length === 0 && !error && (
          <div className="text-center py-12 text-slate-400">
            <Inbox className="mx-auto mb-2" size={36} />
            No tasks yet. Add your first one above.
          </div>
        )}

        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onToggle={toggleTask}
            onDelete={removeTask}
            onReanalyze={reanalyze}
          />
        ))}
      </div>
    </main>
  );
}