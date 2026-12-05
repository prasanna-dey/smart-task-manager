import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 h-16">
        <a href="#" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="logo" className="h-8 w-8" />
          <span className="font-bold text-slate-800">Smart Task Manager</span>
        </a>
        <a
          href="#app"
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition"
        >
          <Sparkles size={16} /> Open App
        </a>
      </nav>
    </header>
  );
}