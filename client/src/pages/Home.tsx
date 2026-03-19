import { useState, useEffect, useCallback } from "react";
import { useFastingStore, FASTING_PHASES, getCurrentPhase } from "@/store/fastingStore";
import CircularTimer from "@/components/fasting/CircularTimer";
import PhaseTimeline from "@/components/fasting/PhaseTimeline";
import { Droplets, Smile, ClipboardList, Square, Flame, Trophy, Clock, Zap, Coffee } from "lucide-react";

const moods = ["Great", "Good", "Okay", "Tired", "Struggling"];
const symptomsList = ["Headache", "Dizziness", "Hunger Pangs", "Fatigue", "Nausea", "Irritability", "None"];

function formatDuration(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const {
    profile,
    activePlan,
    activeFast,
    completedFasts,
    todayChecklist,
    startFast,
    endFast,
    logWater,
    logElectrolyte,
    logCoffee,
    logMood,
    logSymptoms,
    toggleChecklistItem,
  } = useFastingStore();

  const [now, setNow] = useState(Date.now());
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const [showMoodPicker, setShowMoodPicker] = useState(false);
  const [showSymptomPicker, setShowSymptomPicker] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [showCompletion, setShowCompletion] = useState(false);

  useEffect(() => {
    if (!activeFast) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [activeFast]);

  const elapsedMs = activeFast ? now - new Date(activeFast.startTime).getTime() : 0;
  const elapsedHours = elapsedMs / 3600000;
  const targetMs = activeFast ? activeFast.targetDuration * 3600000 : 0;
  const progress = targetMs > 0 ? Math.min(elapsedMs / targetMs, 1) : 0;
  const percentage = Math.min(Math.round(progress * 100), 100);
  const currentPhase = activeFast ? getCurrentPhase(elapsedHours) : null;

  const streak = (() => {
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
      if (hasFast || (i === 0 && activeFast)) {
        count++;
      } else if (i > 0) break;
    }
    return count;
  })();

  const totalHours = Math.round(completedFasts.reduce((sum, f) => sum + f.actualDuration / 60, 0));

  const handleEndFast = useCallback(() => {
    endFast();
    setShowEndConfirm(false);
    setShowCompletion(true);
  }, [endFast]);

  const handleSubmitSymptoms = useCallback(() => {
    logSymptoms(selectedSymptoms);
    setSelectedSymptoms([]);
    setShowSymptomPicker(false);
  }, [logSymptoms, selectedSymptoms]);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white pb-24" data-testid="home-screen">
      <div className="px-5 pt-6">
        <h1 className="text-xl font-bold" data-testid="text-greeting">
          {getGreeting()}, {profile.name || "there"}
        </h1>
        <p className="text-[#4A5073] text-sm">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="flex gap-3 px-5 mt-4">
        {[
          { icon: <Flame className="w-4 h-4 text-[#FFB800]" />, value: streak, label: "Streak" },
          { icon: <Trophy className="w-4 h-4 text-[#7B61FF]" />, value: completedFasts.length, label: "Fasts" },
          { icon: <Clock className="w-4 h-4 text-[#00B4D8]" />, value: `${totalHours}h`, label: "Total" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex-1 bg-[#131829] rounded-2xl p-3 flex flex-col items-center gap-1"
            data-testid={`stat-${stat.label.toLowerCase()}`}
          >
            {stat.icon}
            <span className="text-lg font-bold">{stat.value}</span>
            <span className="text-[10px] text-[#4A5073] uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center mt-8">
        <CircularTimer
          progress={activeFast ? progress : 0}
          elapsed={activeFast ? formatDuration(elapsedMs) : "00:00:00"}
          target={activePlan.fastingHours.toString()}
          percentage={percentage}
          phaseColor={currentPhase?.color || "#1C2237"}
          idle={!activeFast}
          planName={activePlan.name}
        />
      </div>

      {activeFast && currentPhase && (
        <div
          className="mx-5 mt-6 p-4 rounded-2xl border"
          style={{
            borderColor: `${currentPhase.color}40`,
            backgroundColor: `${currentPhase.color}10`,
          }}
          data-testid="current-phase-banner"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{currentPhase.icon}</span>
            <span className="font-bold" style={{ color: currentPhase.color }}>
              {currentPhase.name}
            </span>
          </div>
          <p className="text-sm text-[#8A8FA8] mt-1">{currentPhase.description}</p>
        </div>
      )}

      {!activeFast ? (
        <div className="px-5 mt-6 space-y-4">
          <button
            onClick={startFast}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold text-lg active:scale-[0.98] transition-transform"
            data-testid="button-start-fast"
          >
            Start Fasting
          </button>

          <div className="bg-[#131829] rounded-2xl p-4 border border-[#1C2237]">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Your Current Plan</h3>
              <span className="text-sm text-[#00E5A0]">{activePlan.name}</span>
            </div>
            <p className="text-sm text-[#4A5073] mt-1">
              {activePlan.fastingHours}h fasting{" "}
              {activePlan.eatingHours > 0 ? `/ ${activePlan.eatingHours}h eating` : ""}
            </p>
          </div>

          <div className="bg-[#131829] rounded-2xl p-4 border border-[#1C2237]">
            <h3 className="font-semibold mb-3">Today's Checklist</h3>
            {todayChecklist.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                className="flex items-center gap-3 w-full py-2"
                data-testid={`checklist-${item.id}`}
              >
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                    item.checked
                      ? "bg-[#00E5A0] border-[#00E5A0]"
                      : "border-[#4A5073]"
                  }`}
                >
                  {item.checked && <span className="text-xs text-[#0A0E1A]">✓</span>}
                </div>
                <span className={`text-sm ${item.checked ? "text-[#4A5073] line-through" : ""}`}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <div className="bg-[#131829] rounded-2xl p-4 border border-[#1C2237]">
            <h3 className="font-semibold mb-3">What Happens During Your Fast</h3>
            <PhaseTimeline elapsedHours={0} compact />
          </div>
        </div>
      ) : (
        <div className="px-5 mt-6 space-y-4">
          <div className="bg-[#131829] rounded-2xl p-4 border border-[#1C2237]">
            <h3 className="font-semibold mb-3">Autophagy Timeline</h3>
            <PhaseTimeline elapsedHours={elapsedHours} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={logWater}
              className="bg-[#131829] rounded-2xl p-3 flex flex-col items-center gap-1.5 border border-[#1C2237] active:scale-[0.97] transition-transform"
              data-testid="button-log-water"
            >
              <Droplets className="w-5 h-5 text-[#00B4D8]" />
              <span className="text-[10px] text-[#8A8FA8]">Water</span>
              <span className="text-xs font-bold">
                {activeFast.waterIntake}/{profile.dailyWaterTarget}
              </span>
            </button>
            <button
              onClick={logElectrolyte}
              className="bg-[#131829] rounded-2xl p-3 flex flex-col items-center gap-1.5 border border-[#1C2237] active:scale-[0.97] transition-transform"
              data-testid="button-log-electrolyte"
            >
              <Zap className="w-5 h-5 text-[#FFB800]" />
              <span className="text-[10px] text-[#8A8FA8]">Electrolytes</span>
              <span className="text-xs font-bold">{activeFast.electrolyteIntake ?? 0}</span>
            </button>
            <button
              onClick={logCoffee}
              className="bg-[#131829] rounded-2xl p-3 flex flex-col items-center gap-1.5 border border-[#1C2237] active:scale-[0.97] transition-transform"
              data-testid="button-log-coffee"
            >
              <Coffee className="w-5 h-5 text-[#FF6B35]" />
              <span className="text-[10px] text-[#8A8FA8]">Coffee</span>
              <span className="text-xs font-bold">{activeFast.coffeeIntake ?? 0}</span>
            </button>
            <button
              onClick={() => setShowMoodPicker(true)}
              className="bg-[#131829] rounded-2xl p-3 flex flex-col items-center gap-1.5 border border-[#1C2237] active:scale-[0.97] transition-transform"
              data-testid="button-log-mood"
            >
              <Smile className="w-5 h-5 text-[#00E5A0]" />
              <span className="text-[10px] text-[#8A8FA8]">Mood</span>
            </button>
            <button
              onClick={() => setShowSymptomPicker(true)}
              className="bg-[#131829] rounded-2xl p-3 flex flex-col items-center gap-1.5 border border-[#1C2237] active:scale-[0.97] transition-transform"
              data-testid="button-log-symptoms"
            >
              <ClipboardList className="w-5 h-5 text-[#7B61FF]" />
              <span className="text-[10px] text-[#8A8FA8]">Symptoms</span>
            </button>
          </div>

          <button
            onClick={() => setShowEndConfirm(true)}
            className="w-full py-4 rounded-2xl bg-[#FF4757]/10 border border-[#FF4757]/30 text-[#FF4757] font-bold active:scale-[0.98] transition-transform"
            data-testid="button-end-fast"
          >
            End Fast
          </button>
        </div>
      )}

      {showEndConfirm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237]">
            <h3 className="text-xl font-bold mb-2">End your fast?</h3>
            <p className="text-[#8A8FA8] mb-4">
              You've been fasting for {formatDuration(elapsedMs)}
            </p>

            <div className="bg-[#00E5A0]/5 rounded-xl p-4 mb-5 border border-[#00E5A0]/20">
              <p className="text-sm font-semibold text-[#00E5A0] mb-2">
                Break Your Fast Gently
              </p>
              <p className="text-xs text-[#8A8FA8] leading-relaxed">
                {elapsedHours < 18
                  ? "Start with something light — a small portion of fruit, yogurt, or a handful of nuts works well."
                  : elapsedHours < 36
                  ? "Begin with bone broth or a light soup, then wait 30 minutes before eating a small, balanced meal. Avoid heavy or processed foods."
                  : "Start with bone broth only. After 1-2 hours, try soft foods like eggs or steamed vegetables. Avoid large meals for the first 24 hours to prevent refeeding issues."}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowEndConfirm(false)}
                className="flex-1 py-3 rounded-xl bg-[#00E5A0]/10 text-[#00E5A0] font-semibold"
                data-testid="button-keep-going"
              >
                Keep Going
              </button>
              <button
                onClick={handleEndFast}
                className="flex-1 py-3 rounded-xl bg-[#FF4757] text-white font-semibold"
                data-testid="button-confirm-end"
              >
                End Fast
              </button>
            </div>
          </div>
        </div>
      )}

      {showMoodPicker && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237]">
            <h3 className="text-xl font-bold mb-4">How are you feeling?</h3>
            <div className="flex flex-col gap-2">
              {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    logMood(m);
                    setShowMoodPicker(false);
                  }}
                  className="py-3 rounded-xl bg-[#1C2237] text-white font-medium active:bg-[#00E5A0]/20"
                  data-testid={`button-mood-${m.toLowerCase()}`}
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowMoodPicker(false)}
              className="w-full mt-3 py-3 rounded-xl text-[#4A5073]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {showSymptomPicker && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237]">
            <h3 className="text-xl font-bold mb-4">Any symptoms?</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {symptomsList.map((s) => (
                <button
                  key={s}
                  onClick={() =>
                    setSelectedSymptoms((prev) =>
                      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
                    )
                  }
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedSymptoms.includes(s)
                      ? "bg-[#7B61FF] text-white"
                      : "bg-[#1C2237] text-[#8A8FA8]"
                  }`}
                  data-testid={`button-symptom-${s.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={handleSubmitSymptoms}
              className="w-full py-3 rounded-xl bg-[#7B61FF] text-white font-semibold"
              data-testid="button-submit-symptoms"
            >
              Log Symptoms
            </button>
          </div>
        </div>
      )}

      {showCompletion && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237] text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h3 className="text-2xl font-bold mb-2">Fast Complete!</h3>
            {completedFasts[0] && (
              <div className="space-y-3 my-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#8A8FA8]">Duration</span>
                  <span className="font-semibold">
                    {Math.floor(completedFasts[0].actualDuration / 60)}h{" "}
                    {completedFasts[0].actualDuration % 60}m
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8A8FA8]">Phases Reached</span>
                  <span className="font-semibold">{completedFasts[0].phasesReached.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#8A8FA8]">Water</span>
                  <span className="font-semibold">{completedFasts[0].waterIntake} glasses</span>
                </div>
                {(completedFasts[0].electrolyteIntake > 0 || completedFasts[0].coffeeIntake > 0) && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8A8FA8]">Supplements</span>
                    <span className="font-semibold">
                      {completedFasts[0].electrolyteIntake > 0 && `${completedFasts[0].electrolyteIntake} electrolytes`}
                      {completedFasts[0].electrolyteIntake > 0 && completedFasts[0].coffeeIntake > 0 && ", "}
                      {completedFasts[0].coffeeIntake > 0 && `${completedFasts[0].coffeeIntake} coffees`}
                    </span>
                  </div>
                )}
              </div>
            )}
            <p className="text-[#00E5A0] text-sm mb-4">
              Great job! Your body is thanking you for the cellular cleanup.
            </p>
            <button
              onClick={() => setShowCompletion(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold"
              data-testid="button-close-completion"
            >
              Save & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
