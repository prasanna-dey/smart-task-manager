import { ListChecks, CheckCircle2, Flame } from "lucide-react";

export default function Stats({ total, completed, highPending }) {
  const items = [
    {
      label: "Total tasks",
      value: total,
      icon: ListChecks,
      color: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300",
    },
    {
      label: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-300",
    },
    {
      label: "High priority pending",
      value: highPending,
      icon: Flame,
      color: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      {items.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm transition-all duration-300 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:shadow-[0_0_24px_rgba(99,102,241,0.25)]"
        >
          <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${color}`}>
            <Icon size={18} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        </div>
      ))}
    </div>
  );
}