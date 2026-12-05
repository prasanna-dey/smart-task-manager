import { BrainCircuit, CalendarClock, ListChecks } from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Priority",
    text: "Every task is analyzed by Generative AI and marked low, medium or high priority.",
  },
  {
    icon: CalendarClock,
    title: "Realistic Deadlines",
    text: "AI suggests how many days a task needs, so deadlines are not just guesses.",
  },
  {
    icon: ListChecks,
    title: "Full Task Control",
    text: "Create, edit, complete and delete tasks. Re-run the AI analysis anytime.",
  },
];

export default function Features() {
  return (
    <section id="features" className="max-w-5xl mx-auto px-4 py-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center text-slate-900">
        Why Smart Task Manager?
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Icon size={22} />
            </div>
            <h3 className="mt-4 font-semibold text-slate-800">{title}</h3>
            <p className="mt-2 text-sm text-slate-500">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}