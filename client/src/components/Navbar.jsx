import { Link } from "react-router-dom";
import { ListTodo } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 h-16">
        <Link to="/" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="logo" className="h-8 w-8" />
          <span className="font-bold text-slate-800">Smart Task Manager</span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
            <a href="/#features" className="hover:text-indigo-600 transition">Features</a>
          </div>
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