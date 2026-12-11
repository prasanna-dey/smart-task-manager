import { Link } from "react-router-dom";
import { ListTodo, Activity } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="logo" className="h-8 w-8" />
          <span className="hidden min-[400px]:inline font-bold text-slate-800 dark:text-slate-100">
            Smart Task Manager
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Home</Link>
            <a href="/#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Features</a>
            <Link to="/analytics" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Analytics</Link>
          </div>

          <Link
            to="/analytics"
            aria-label="Analytics"
            title="Analytics"
            className="sm:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
          >
            <Activity size={18} />
          </Link>

          <ThemeToggle />
          <Link
            to="/tasks"
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-[0_0_22px_rgba(79,70,229,0.6)]"
          >
            <ListTodo size={16} /> Your Tasks
          </Link>
        </div>
      </nav>
    </header>
  );
}
