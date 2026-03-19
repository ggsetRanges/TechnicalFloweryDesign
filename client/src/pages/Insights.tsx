import { useState, useMemo } from "react";
import { useFastingStore } from "@/store/fastingStore";
import { Flame, Trophy, Clock, TrendingUp, Trash2, ChevronDown, ChevronUp } from "lucide-react";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function Insights() {
  const { completedFasts, deleteCompletedFast } = useFastingStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<"week" | "month" | "all">("week");

  const totalFasts = completedFasts.length;
  const totalHours = Math.round(completedFasts.reduce((s, f) => s + f.actualDuration / 60, 0));
  const avgDuration = totalFasts > 0 ? Math.round(totalHours / totalFasts) : 0;
  const longestFast = completedFasts.length > 0
    ? Math.round(Math.max(...completedFasts.map((f) => f.actualDuration)) / 60)
    : 0;

  const streak = useMemo(() => {
    let count = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const hasFast = completedFasts.some((f) => {
        const fd = new Date(f.startTime);
        fd.setHours(0, 0, 0, 0);
        return fd.getTime() === d.getTime();
      });
      if (hasFast) count++;
      else if (i > 0) break;
    }
    return count;
  }, [completedFasts]);

  const longestStreak = useMemo(() => {
    if (completedFasts.length === 0) return 0;
    const days = new Set<string>();
    completedFasts.forEach((f) => {
      const d = new Date(f.startTime);
      days.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
    });
    const sorted = Array.from(days).sort();
    let maxStreak = 1;
    let current = 1;
    for (let i = 1; i < sorted.length; i++) {
      const prev = new Date(sorted[i - 1]);
      const curr = new Date(sorted[i]);
      const diff = (curr.getTime() - prev.getTime()) / 86400000;
      if (diff <= 1) {
        current++;
        maxStreak = Math.max(maxStreak, current);
      } else {
        current = 1;
      }
    }
    return maxStreak;
  }, [completedFasts]);

  const chartData = useMemo(() => {
    const now = new Date();
    const dayCount = timeRange === "week" ? 7 : timeRange === "month" ? 30 : Math.min(completedFasts.length > 0 ? Math.ceil((now.getTime() - new Date(completedFasts[completedFasts.length - 1].startTime).getTime()) / 86400000) + 1 : 7, 90);
    const days = [];
    for (let i = dayCount - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const dayFasts = completedFasts.filter((f) => {
        const fd = new Date(f.startTime);
        fd.setHours(0, 0, 0, 0);
        return fd.getTime() === d.getTime();
      });
      const hours = dayFasts.reduce((s, f) => s + f.actualDuration / 60, 0);
      days.push({
        label: timeRange === "week"
          ? d.toLocaleDateString("en-US", { weekday: "short" })
          : d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        hours: Math.round(hours * 10) / 10,
        level: hours >= 24 ? "strong" : hours >= 16 ? "moderate" : hours > 0 ? "mild" : "none",
      });
    }
    return days;
  }, [completedFasts, timeRange]);

  const displayData = useMemo(() => {
    if (timeRange === "week") return chartData;
    if (timeRange === "month") {
      const chunkSize = Math.ceil(chartData.length / 10);
      const aggregated = [];
      for (let i = 0; i < chartData.length; i += chunkSize) {
        const chunk = chartData.slice(i, i + chunkSize);
        const totalHrs = chunk.reduce((s, d) => s + d.hours, 0);
        const maxLevel = chunk.reduce((best, d) => {
          const order = { none: 0, mild: 1, moderate: 2, strong: 3 };
          return (order[d.level as keyof typeof order] || 0) > (order[best as keyof typeof order] || 0) ? d.level : best;
        }, "none");
        aggregated.push({ label: chunk[0].label, hours: Math.round(totalHrs * 10) / 10, level: maxLevel });
      }
      return aggregated;
    }
    const chunkSize = Math.ceil(chartData.length / 12);
    const aggregated = [];
    for (let i = 0; i < chartData.length; i += chunkSize) {
      const chunk = chartData.slice(i, i + chunkSize);
      const totalHrs = chunk.reduce((s, d) => s + d.hours, 0);
      const maxLevel = chunk.reduce((best, d) => {
        const order = { none: 0, mild: 1, moderate: 2, strong: 3 };
        return (order[d.level as keyof typeof order] || 0) > (order[best as keyof typeof order] || 0) ? d.level : best;
      }, "none");
      aggregated.push({ label: chunk[0].label, hours: Math.round(totalHrs * 10) / 10, level: maxLevel });
    }
    return aggregated;
  }, [chartData, timeRange]);

  const maxHours = Math.max(...displayData.map((d) => d.hours), 1);

  const levelColors: Record<string, string> = {
    none: "#1C2237",
    mild: "#00E5A0",
    moderate: "#7B61FF",
    strong: "#00B4D8",
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white pb-24" data-testid="insights-screen">
      <div className="px-5 pt-6">
        <h1 className="text-2xl font-bold" data-testid="text-insights-title">Insights</h1>
      </div>

      <div className="px-5 mt-4 overflow-x-auto">
        <div className="flex gap-3 min-w-max">
          {[
            { icon: <Flame className="w-4 h-4 text-[#FFB800]" />, value: streak, label: "Current Streak" },
            { icon: <Trophy className="w-4 h-4 text-[#7B61FF]" />, value: longestStreak, label: "Best Streak" },
            { icon: <Clock className="w-4 h-4 text-[#00B4D8]" />, value: `${totalHours}h`, label: "Total Hours" },
            { icon: <TrendingUp className="w-4 h-4 text-[#00E5A0]" />, value: totalFasts, label: "Total Fasts" },
            { icon: <Clock className="w-4 h-4 text-[#FF6B35]" />, value: `${avgDuration}h`, label: "Avg Duration" },
            { icon: <Trophy className="w-4 h-4 text-[#FF4757]" />, value: `${longestFast}h`, label: "Longest Fast" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-[#131829] rounded-2xl p-4 flex flex-col items-center gap-1 min-w-[100px] border border-[#1C2237]"
              data-testid={`insight-${s.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {s.icon}
              <span className="text-xl font-bold">{s.value}</span>
              <span className="text-[10px] text-[#4A5073] uppercase tracking-wider text-center">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mt-6">
        <div className="bg-[#131829] rounded-2xl p-5 border border-[#1C2237]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Weekly Overview</h3>
            <div className="flex gap-1 bg-[#1C2237] rounded-lg p-0.5">
              {(["week", "month", "all"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeRange(t)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    timeRange === t ? "bg-[#00E5A0] text-[#0A0E1A]" : "text-[#4A5073]"
                  }`}
                  data-testid={`button-range-${t}`}
                >
                  {t === "week" ? "Week" : t === "month" ? "Month" : "All"}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-end gap-2 h-32">
            {displayData.map((d) => (
              <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full relative" style={{ height: "100px" }}>
                  <div
                    className="absolute bottom-0 w-full rounded-t-lg transition-all"
                    style={{
                      height: `${(d.hours / maxHours) * 100}%`,
                      backgroundColor: levelColors[d.level],
                      minHeight: d.hours > 0 ? "4px" : "0",
                    }}
                  />
                </div>
                <span className="text-[10px] text-[#4A5073]">{d.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 mt-6">
        <h3 className="font-semibold mb-3">Fasting History</h3>
        {completedFasts.length === 0 ? (
          <div className="bg-[#131829] rounded-2xl p-8 border border-[#1C2237] text-center">
            <p className="text-[#4A5073]">No completed fasts yet</p>
            <p className="text-xs text-[#4A5073] mt-1">Start your first fast from the Home tab</p>
          </div>
        ) : (
          <div className="space-y-3">
            {completedFasts.map((fast) => (
              <div
                key={fast.id}
                className="bg-[#131829] rounded-2xl border border-[#1C2237] overflow-hidden"
                data-testid={`history-${fast.id}`}
              >
                <button
                  onClick={() => setExpandedId(expandedId === fast.id ? null : fast.id)}
                  className="w-full p-4 flex items-center justify-between"
                >
                  <div className="text-left">
                    <p className="font-medium">{fast.planName}</p>
                    <p className="text-sm text-[#4A5073]">{formatDate(fast.startTime)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#00E5A0]">
                      {Math.floor(fast.actualDuration / 60)}h {fast.actualDuration % 60}m
                    </span>
                    {expandedId === fast.id ? (
                      <ChevronUp className="w-4 h-4 text-[#4A5073]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#4A5073]" />
                    )}
                  </div>
                </button>

                {expandedId === fast.id && (
                  <div className="px-4 pb-4 space-y-2 border-t border-[#1C2237] pt-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#4A5073]">Phases Reached</span>
                      <span>{fast.phasesReached.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#4A5073]">Water Intake</span>
                      <span>{fast.waterIntake} glasses</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#4A5073]">Moods</span>
                      <span>{fast.moods.map((m) => m.mood).join(", ") || "—"}</span>
                    </div>
                    {fast.notes && (
                      <p className="text-sm text-[#8A8FA8] mt-2">{fast.notes}</p>
                    )}
                    <button
                      onClick={() => deleteCompletedFast(fast.id)}
                      className="flex items-center gap-1 text-sm text-[#FF4757] mt-2"
                      data-testid={`button-delete-${fast.id}`}
                    >
                      <Trash2 className="w-3 h-3" />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
