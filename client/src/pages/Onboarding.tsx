import { useState } from "react";
import { useFastingStore } from "@/store/fastingStore";
import { ChevronRight, ChevronLeft, Sparkles, ShieldAlert } from "lucide-react";

const goals = [
  { id: "cellular", icon: "🧬", label: "Cellular Renewal & Anti-Aging" },
  { id: "weight", icon: "⚖️", label: "Weight Management" },
  { id: "mental", icon: "🧠", label: "Mental Clarity & Focus" },
  { id: "health", icon: "💪", label: "Overall Health & Longevity" },
  { id: "medical", icon: "🩺", label: "Medical/Therapeutic (Doctor Supervised)" },
];

const levels = [
  { id: "beginner", label: "Complete Beginner", desc: "Never fasted intentionally" },
  { id: "tried", label: "Tried It Before", desc: "Done a few fasts" },
  { id: "intermediate", label: "Intermediate", desc: "Regular intermittent faster" },
  { id: "advanced", label: "Advanced", desc: "Experienced with extended fasts" },
];

function DisclaimerScreen({ onAccept }: { onAccept: () => void }) {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white flex flex-col" data-testid="disclaimer-screen">
      <div className="flex-1 flex flex-col px-6 py-12">
        <div className="flex items-center justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-[#FF4757]/10 flex items-center justify-center">
            <ShieldAlert className="w-10 h-10 text-[#FF4757]" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-2" data-testid="text-disclaimer-title">
          Important Health Disclaimer
        </h1>
        <p className="text-[#8A8FA8] text-center text-sm mb-8">
          Please read carefully before continuing
        </p>

        <div className="bg-[#131829] rounded-2xl p-5 border border-[#FF4757]/20 space-y-4">
          <p className="text-sm text-[#8A8FA8] leading-relaxed">
            Fasting is a powerful practice but is not risk-free. This app is designed for
            educational and tracking purposes only and does <strong className="text-white">not</strong> provide
            medical advice, diagnosis, or treatment.
          </p>

          <div className="bg-[#FF4757]/5 rounded-xl p-4">
            <p className="text-sm text-[#FF4757] font-semibold mb-2">
              Fasting is NOT recommended for:
            </p>
            <ul className="text-sm text-[#8A8FA8] space-y-1">
              <li>• Children and teenagers</li>
              <li>• Pregnant or breastfeeding women</li>
              <li>• Elderly individuals</li>
              <li>• People with eating disorders or history of them</li>
              <li>• Individuals with diabetes or low blood pressure</li>
              <li>• Anyone on medications that require food intake</li>
            </ul>
          </div>

          <p className="text-sm text-[#8A8FA8] leading-relaxed">
            Always consult a qualified healthcare professional before beginning any fasting
            program. Extended fasting (24+ hours) should only be done under medical supervision.
          </p>
        </div>

        <label className="flex items-start gap-3 mt-6 cursor-pointer" data-testid="label-accept-disclaimer">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1 w-5 h-5 accent-[#00E5A0] flex-shrink-0"
            data-testid="checkbox-accept-disclaimer"
          />
          <span className="text-sm text-[#8A8FA8]">
            I have read and understood this disclaimer. I acknowledge that this app is not a
            substitute for professional medical advice and I use it at my own risk.
          </span>
        </label>
      </div>

      <div className="px-6 pb-8">
        <button
          onClick={onAccept}
          disabled={!accepted}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold text-lg disabled:opacity-30 transition-opacity"
          data-testid="button-accept-disclaimer"
        >
          I Understand & Accept
        </button>
      </div>
    </div>
  );
}

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [selectedGoal, setSelectedGoal] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [notifs, setNotifs] = useState({
    milestones: true,
    hydration: true,
    dailyReminder: true,
    weeklySummary: true,
  });
  const { profile, setProfile, acceptDisclaimer, completeOnboarding } = useFastingStore();

  if (!profile.disclaimerAccepted) {
    return <DisclaimerScreen onAccept={acceptDisclaimer} />;
  }

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const finish = () => {
    setProfile({
      goal: selectedGoal,
      experienceLevel: selectedLevel,
      notificationPreferences: {
        ...notifs,
        reminderTime: "08:00",
        hydrationInterval: 2,
      },
    });
    completeOnboarding();
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white flex flex-col" data-testid="onboarding-screen">
      <div className="flex gap-1.5 px-6 pt-6">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all ${
              i <= step ? "bg-[#00E5A0]" : "bg-[#1C2237]"
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col px-6 py-8">
        {step === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#00E5A0] to-[#00B4D8] flex items-center justify-center">
              <Sparkles className="w-16 h-16 text-[#0A0E1A]" />
            </div>
            <h1 className="text-3xl font-bold" data-testid="text-welcome-title">Welcome to Autophagy</h1>
            <p className="text-[#8A8FA8] text-lg max-w-xs">
              Your journey to cellular renewal and longevity starts here
            </p>
            <button
              onClick={next}
              className="mt-8 w-full max-w-xs py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold text-lg"
              data-testid="button-get-started"
            >
              Get Started
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-2xl font-bold" data-testid="text-goal-title">What's your primary goal?</h2>
            <div className="flex flex-col gap-3">
              {goals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGoal(g.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                    selectedGoal === g.id
                      ? "border-[#00E5A0] bg-[#00E5A0]/10"
                      : "border-[#1C2237] bg-[#131829]"
                  }`}
                  data-testid={`button-goal-${g.id}`}
                >
                  <span className="text-2xl">{g.icon}</span>
                  <span className="font-medium">{g.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-2xl font-bold" data-testid="text-experience-title">What's your fasting experience?</h2>
            <div className="flex flex-col gap-3">
              {levels.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedLevel(l.id)}
                  className={`flex flex-col items-start p-4 rounded-2xl border-2 transition-all ${
                    selectedLevel === l.id
                      ? "border-[#00E5A0] bg-[#00E5A0]/10"
                      : "border-[#1C2237] bg-[#131829]"
                  }`}
                  data-testid={`button-level-${l.id}`}
                >
                  <span className="font-semibold">{l.label}</span>
                  <span className="text-sm text-[#8A8FA8]">{l.desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col gap-6">
            <h2 className="text-2xl font-bold" data-testid="text-notifs-title">Stay on Track</h2>
            <p className="text-[#8A8FA8]">Choose which notifications you'd like to receive</p>
            <div className="flex flex-col gap-3">
              {[
                { key: "milestones" as const, label: "Fasting milestone alerts", desc: "Know when you enter autophagy zone" },
                { key: "hydration" as const, label: "Hydration reminders", desc: "Every 2 hours during fasting" },
                { key: "dailyReminder" as const, label: "Daily fasting reminders", desc: "At your preferred time" },
                { key: "weeklySummary" as const, label: "Weekly progress summaries", desc: "Review your week" },
              ].map((n) => (
                <div
                  key={n.key}
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#131829] border border-[#1C2237]"
                >
                  <div className="flex-1">
                    <p className="font-medium">{n.label}</p>
                    <p className="text-sm text-[#8A8FA8]">{n.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifs((prev) => ({ ...prev, [n.key]: !prev[n.key] }))}
                    className={`w-12 h-7 rounded-full relative transition-all ${
                      notifs[n.key] ? "bg-[#00E5A0]" : "bg-[#1C2237]"
                    }`}
                    data-testid={`toggle-${n.key}`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all ${
                        notifs[n.key] ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {step > 0 && (
        <div className="px-6 pb-8 flex gap-3">
          <button
            onClick={prev}
            className="py-4 px-6 rounded-xl bg-[#1C2237] text-white font-semibold"
            data-testid="button-back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {step < 3 ? (
            <button
              onClick={next}
              disabled={
                (step === 1 && !selectedGoal) || (step === 2 && !selectedLevel)
              }
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold text-lg disabled:opacity-40"
              data-testid="button-next"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={finish}
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold text-lg"
              data-testid="button-start-journey"
            >
              Start My Journey
            </button>
          )}
        </div>
      )}
    </div>
  );
}
