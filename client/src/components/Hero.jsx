import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import DemoCard from "./DemoCard";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-200/50 dark:bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-24 -right-24 h-96 w-96 rounded-full bg-violet-200/50 dark:bg-violet-500/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 pt-20 pb-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-sm font-medium px-4 py-1.5 shadow-sm cursor-default transition-all duration-300 hover:border-indigo-300 hover:shadow-[0_0_22px_rgba(99,102,241,0.45)]">
          <Sparkles size={16} /> Powered by Generative AI
        </span>

        <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
          Let AI decide what to do{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
            first
          </span>
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
          Add your tasks. AI analyzes each one and suggests a priority level and
          a realistic deadline, so you always know where to start.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/tasks"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]"
          >
            Get Started <ArrowRight size={18} />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-medium px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:shadow-[0_0_24px_rgba(99,102,241,0.3)]"
          >
            See features
          </a>
        </div>

        <DemoCard />
      </div>
    </section>
  );
}