import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, CalendarClock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-slate-50">
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="pointer-events-none absolute top-24 -right-24 h-96 w-96 rounded-full bg-violet-200/50 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 pt-20 pb-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white border border-indigo-100 text-indigo-600 text-sm font-medium px-4 py-1.5 shadow-sm cursor-default transition-all duration-300 hover:border-indigo-300 hover:shadow-[0_0_22px_rgba(99,102,241,0.45)]">
          <Sparkles size={16} /> Powered by Generative AI
        </span>

        <h1 className="mt-6 text-4xl sm:text-6xl font-bold tracking-tight text-slate-900">
          Let AI decide what to do{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            first
          </span>
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-600">
          Add your tasks. AI analyzes each one and suggests a priority level and
          a realistic deadline, so you always know where to start.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/tasks"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(79,70,229,0.6)]"
          >
            Get Started <ArrowRight size={18} />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 bg-white text-slate-700 font-medium px-6 py-3 rounded-xl border border-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700 hover:shadow-[0_0_24px_rgba(99,102,241,0.3)]"
          >
            See features
          </a>
        </div>

        <div className="mt-14 max-w-md mx-auto text-left bg-white rounded-2xl border border-slate-200 shadow-xl p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-slate-800">
              Prepare for DBMS semester exam
            </h3>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-700">
              High
            </span>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500">
            <CalendarClock size={16} /> Suggested deadline: in 3 days
          </p>
          <p className="mt-3 text-xs bg-indigo-50 text-indigo-700 rounded-lg px-3 py-2 flex gap-2">
            <Sparkles size={14} className="shrink-0 mt-0.5" />
            Exam is close and 6 chapters are pending, so this needs to start today.
          </p>
        </div>
      </div>
    </section>
  );
}