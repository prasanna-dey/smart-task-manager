import { ListChecks, CheckCircle2, Flame } from "lucide-react";

export default function Stats({ total, completed, highPending }) {
  const items = [
    { label: "Total tasks", value: total, icon: ListChecks, color: "bg-indigo-50 text-indigo-600" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "bg-green-50 text-green-600" },
    { label: "High priority pending", value: highPending, icon: Flame, color: "bg-red-50 text-red-600" },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      {items.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"
        >
          <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${color}`}>
            <Icon size={18} />
          </div>
          <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
          <p className="text-xs text-slate-500">{label}</p>
        </div>
      ))}
    </div>
  );
}