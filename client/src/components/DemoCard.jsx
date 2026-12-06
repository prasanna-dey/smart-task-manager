import { Sparkles, CalendarClock } from "lucide-react";

const samples = [
  {
    title: "Prepare for DBMS semester exam",
    priority: "high",
    deadline: "in 3 days",
    reason: "Exam is close and 6 chapters are pending, so this needs to start today.",
  },
  {
    title: "Submit internship application",
    priority: "medium",
    deadline: "in 7 days",
    reason: "There is a week left, so it is not urgent yet but should not be delayed.",
  },
  {
    title: "Fix login bug before the demo",
    priority: "high",
    deadline: "in 1 day",
    reason: "A blocking bug right before a demo needs immediate attention.",
  },
  {
    title: "Update resume for campus placement",
    priority: "medium",
    deadline: "in 5 days",
    reason: "Placement season is near, so a polished resume is needed soon.",
  },
  {
    title: "Organize old notes and photos",
    priority: "low",
    deadline: "in 3 weeks",
    reason: "A housekeeping task with no deadline pressure, safe to do later.",
  },
];

const badge = {
  high: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  low: "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300",
};

export default function DemoCard() {
  const loop = [...samples, ...samples];

  return (
    <div className="mt-14">
      <div className="marquee marquee-mask max-w-4xl mx-auto overflow-hidden py-4">
        <div className="marquee-track">
          {loop.map((s, i) => (
            <div
              key={i}
              className="w-[21rem] shrink-0 pr-5"
              aria-hidden={i >= samples.length}
            >
              <div className="h-full text-left bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg dark:shadow-black/30 p-5 transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(99,102,241,0.3)]">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100">{s.title}</h3>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${badge[s.priority]}`}
                  >
                    {s.priority}
                  </span>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                  <CalendarClock size={16} /> Suggested deadline: {s.deadline}
                </p>
                <p className="mt-3 text-xs bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 rounded-lg px-3 py-2 flex gap-2">
                  <Sparkles size={14} className="shrink-0 mt-0.5" />
                  {s.reason}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-2 text-center text-xs text-slate-400 dark:text-slate-500">
        Sample tasks. Add your own to see real AI analysis.
      </p>
    </div>
  );
}