import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, ListChecks, CheckCircle2, Clock, Sparkles } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import * as api from "../api";

const tick = { fill: "currentColor", fontSize: 12 };
const tooltipStyle = {
  background: "#0f172a",
  border: "1px solid #334155",
  borderRadius: 12,
  color: "#e2e8f0",
  fontSize: 12,
};

const formatDay = (d) =>
  new Date(`${d}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

function Card({ title, subtitle, children }) {
  return (
    <div className="min-w-0 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm transition-all duration-300 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:shadow-[0_0_26px_rgba(99,102,241,0.2)]">
      <h3 className="font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      {subtitle && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>
      )}
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm transition-all duration-300 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:shadow-[0_0_24px_rgba(99,102,241,0.2)]">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={18} />
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-800 dark:text-white">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}

function Ring({ percent }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 -rotate-90">
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="12"
        className="stroke-slate-200 dark:stroke-slate-800" />
      <circle cx="60" cy="60" r={r} fill="none" strokeWidth="12" strokeLinecap="round"
        className="stroke-indigo-600 dark:stroke-indigo-400 transition-all duration-700"
        strokeDasharray={c} strokeDashoffset={c - (c * percent) / 100} />
    </svg>
  );
}

function PriorityBar({ items, total }) {
  const order = ["high", "medium", "low"];
  const colors = { high: "bg-red-500", medium: "bg-amber-500", low: "bg-green-500" };
  const map = Object.fromEntries(items.map((i) => [i.priority, i.count]));
  return (
    <div>
      <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        {order.map((p) =>
          map[p] ? (
            <div
              key={p}
              className={`${colors[p]} transition-all duration-700`}
              style={{ width: `${(map[p] / total) * 100}%` }}
              title={`${p}: ${map[p]}`}
            />
          ) : null
        )}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
        {order.map((p) => (
          <div key={p} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${colors[p]}`} />
            <span className="capitalize text-slate-600 dark:text-slate-300">{p}</span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {map[p] || 0}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getAnalytics()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return (
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-16">
        <p className="text-sm bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 rounded-xl px-4 py-3">
          {error}
        </p>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="flex-1 flex justify-center items-center py-20 text-indigo-600 dark:text-indigo-400">
        <Loader2 className="animate-spin" size={28} />
      </main>
    );
  }

  if (data.total === 0) {
    return (
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics</h2>
        <p className="mt-3 text-slate-500 dark:text-slate-400">
          No data yet. Add a few tasks and your charts will appear here.
        </p>
        <Link
          to="/tasks"
          className="mt-6 inline-flex bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl transition-all duration-300 hover:shadow-[0_0_22px_rgba(79,70,229,0.6)]"
        >
          Add tasks
        </Link>
      </main>
    );
  }

  const hasActual = data.byCategory.some((c) => c.avgActualDays != null);
  const activity = data.activity.map((a) => ({ ...a, label: formatDay(a.date) }));

  const insights = [];
  const top = data.byCategory[0];
  if (top) insights.push(`Most of your tasks are in ${top.category} (${top.total} of ${data.total}).`);
  insights.push(`${data.completionRate}% of your tasks are completed.`);
  if (data.overdue > 0) {
    insights.push(
      `${data.overdue} pending task${data.overdue > 1 ? "s are" : " is"} overdue. Consider doing ${data.overdue > 1 ? "them" : "it"} first.`
    );
  }
  const both = data.byCategory.find(
    (c) => c.avgPlannedDays != null && c.avgActualDays != null
  );
  if (both) {
    insights.push(
      `In ${both.category}, AI planned ${both.avgPlannedDays} days on average and your tasks took ${both.avgActualDays} days.`
    );
  }

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Analytics</h2>
      <p className="text-slate-500 dark:text-slate-400 mt-1 mb-6">
        Completion, category-wise time and activity of your tasks.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col items-center justify-center transition-all duration-300 hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:shadow-[0_0_24px_rgba(99,102,241,0.2)]">
          <div className="relative h-24 w-24">
            <Ring percent={data.completionRate} />
            <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-slate-800 dark:text-white">
              {data.completionRate}%
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Completion rate</p>
        </div>
        <Kpi icon={ListChecks} label="Total tasks" value={data.total}
          color="bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300" />
        <Kpi icon={CheckCircle2} label="Completed" value={data.completed}
          color="bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-300" />
        <Kpi icon={Clock} label="Overdue" value={data.overdue}
          color="bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300" />
      </div>

      <div className="mt-4 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 p-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
          <Sparkles size={16} /> Insights
        </p>
        <ul className="mt-2 space-y-1 text-sm text-indigo-800 dark:text-indigo-200 list-disc pl-5">
          {insights.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card title="Tasks by category" subtitle="Total vs completed">
          <div className="text-slate-500 dark:text-slate-400">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.byCategory} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="category" tick={tick} tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} tick={tick} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(99,102,241,0.08)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="total" name="Total" fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#22C55E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Time per category" subtitle="Average days: AI planned vs actually taken">
          <div className="text-slate-500 dark:text-slate-400">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data.byCategory} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="category" tick={tick} tickLine={false} axisLine={false} />
                <YAxis tick={tick} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: "rgba(99,102,241,0.08)" }}
                  formatter={(v) => (v == null ? "-" : `${v} days`)}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="avgPlannedDays" name="AI planned" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="avgActualDays" name="Actual" fill="#22C55E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {!hasActual && (
            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
              Complete a few tasks to see the actual time.
            </p>
          )}
        </Card>

        <Card title="Priority split" subtitle="How urgent your tasks are">
          <PriorityBar items={data.byPriority} total={data.total} />
        </Card>

        <Card title="Last 7 days" subtitle="Tasks created vs completed">
          <div className="text-slate-500 dark:text-slate-400">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={activity} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="label" tick={tick} tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} tick={tick} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(99,102,241,0.08)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="created" name="Created" fill="#6366F1" radius={[6, 6, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#22C55E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </main>
  );
}