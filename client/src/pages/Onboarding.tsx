import { useState } from "react";
import { useFastingStore, type HealthProfile, DEFAULT_HEALTH_PROFILE } from "@/store/fastingStore";
import { ChevronLeft, Sparkles, ShieldAlert, AlertTriangle } from "lucide-react";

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

const bodyTypes = [
  { id: "underweight", icon: "🪶", label: "Underweight" },
  { id: "slim", icon: "🧍", label: "Slim" },
  { id: "average", icon: "⚖️", label: "Average" },
  { id: "overweight", icon: "🏋️", label: "Overweight" },
  { id: "obese", icon: "🩺", label: "Obese" },
];

const medicalConditionsList = [
  { id: "diabetes", label: "Diabetes (Type 1 or 2)", risk: true },
  { id: "heart-disease", label: "Heart Disease", risk: true },
  { id: "kidney-disease", label: "Kidney Disease / Dialysis", risk: true },
  { id: "high-blood-pressure", label: "High Blood Pressure", risk: false },
  { id: "eating-disorder", label: "Eating Disorder (current or history)", risk: true },
  { id: "thyroid", label: "Thyroid Condition", risk: false },
  { id: "none", label: "None of the above", risk: false },
];

const activityLevels = [
  { id: "sedentary", icon: "🛋️", label: "Sedentary", desc: "Little to no exercise" },
  { id: "lightly-active", icon: "🚶", label: "Lightly Active", desc: "Light exercise 1-3 days/week" },
  { id: "moderately-active", icon: "🏃", label: "Moderately Active", desc: "Moderate exercise 3-5 days/week" },
  { id: "very-active", icon: "💪", label: "Very Active", desc: "Hard exercise 6-7 days/week" },
];

const dietTypes = [
  { id: "standard", label: "Standard / Mixed" },
  { id: "keto", label: "Keto / Low-Carb" },
  { id: "vegetarian", label: "Vegetarian / Vegan" },
  { id: "mediterranean", label: "Mediterranean" },
  { id: "other", label: "Other" },
];

const HIGH_RISK_CONDITIONS = ["diabetes", "heart-disease", "kidney-disease", "eating-disorder"];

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

const TOTAL_STEPS = 5;

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [selectedGoal, setSelectedGoal] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");
  const [healthData, setHealthData] = useState<HealthProfile>({ ...DEFAULT_HEALTH_PROFILE });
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

  const next = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const hasHighRisk = healthData.medicalConditions.some((c) =>
    HIGH_RISK_CONDITIONS.includes(c)
  );

  const toggleCondition = (id: string) => {
    setHealthData((prev) => {
      if (id === "none") {
        return { ...prev, medicalConditions: prev.medicalConditions.includes("none") ? [] : ["none"] };
      }
      const without = prev.medicalConditions.filter((c) => c !== "none");
      return {
        ...prev,
        medicalConditions: without.includes(id)
          ? without.filter((c) => c !== id)
          : [...without, id],
      };
    });
  };

  const canContinue = () => {
    if (step === 1) return !!selectedGoal;
    if (step === 2) return !!healthData.bodyType && healthData.medicalConditions.length > 0 && !!healthData.activityLevel;
    if (step === 3) return !!selectedLevel;
    return true;
  };

  const finish = () => {
    setProfile({
      goal: selectedGoal,
      experienceLevel: selectedLevel,
      healthProfile: healthData,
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
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all ${
              i <= step ? "bg-[#00E5A0]" : "bg-[#1C2237]"
            }`}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col px-6 py-8 overflow-y-auto">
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
          <div className="flex-1 flex flex-col gap-5">
            <div>
              <h2 className="text-2xl font-bold" data-testid="text-health-title">Your Health Profile</h2>
              <p className="text-sm text-[#8A8FA8] mt-1">Help us personalize your fasting experience safely</p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Body Type</p>
              <div className="flex flex-wrap gap-2">
                {bodyTypes.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setHealthData((prev) => ({ ...prev, bodyType: b.id }))}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all text-sm ${
                      healthData.bodyType === b.id
                        ? "border-[#00E5A0] bg-[#00E5A0]/10"
                        : "border-[#1C2237] bg-[#131829]"
                    }`}
                    data-testid={`button-body-${b.id}`}
                  >
                    <span>{b.icon}</span>
                    <span>{b.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Medical Conditions</p>
              <div className="flex flex-col gap-2">
                {medicalConditionsList.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => toggleCondition(c.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-sm text-left ${
                      healthData.medicalConditions.includes(c.id)
                        ? c.risk
                          ? "border-[#FF4757] bg-[#FF4757]/10"
                          : "border-[#00E5A0] bg-[#00E5A0]/10"
                        : "border-[#1C2237] bg-[#131829]"
                    }`}
                    data-testid={`button-condition-${c.id}`}
                  >
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                        healthData.medicalConditions.includes(c.id)
                          ? c.risk
                            ? "bg-[#FF4757] border-[#FF4757]"
                            : "bg-[#00E5A0] border-[#00E5A0]"
                          : "border-[#4A5073]"
                      }`}
                    >
                      {healthData.medicalConditions.includes(c.id) && (
                        <span className="text-xs text-[#0A0E1A]">✓</span>
                      )}
                    </div>
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {hasHighRisk && (
              <div className="bg-[#FF4757]/10 border border-[#FF4757]/30 rounded-xl p-4 flex gap-3" data-testid="warning-high-risk">
                <AlertTriangle className="w-5 h-5 text-[#FF4757] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#FF4757]">Medical Advisory</p>
                  <p className="text-xs text-[#8A8FA8] mt-1 leading-relaxed">
                    Based on your conditions, fasting may carry additional risks. Please consult
                    your doctor before starting any fasting program. Consider starting with shorter
                    fasting windows under medical supervision.
                  </p>
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold">Currently on medication requiring food?</p>
                <button
                  onClick={() => setHealthData((prev) => ({ ...prev, onMedication: !prev.onMedication, medicationNotes: prev.onMedication ? "" : prev.medicationNotes }))}
                  className={`w-12 h-7 rounded-full relative transition-all ${
                    healthData.onMedication ? "bg-[#FFB800]" : "bg-[#1C2237]"
                  }`}
                  data-testid="toggle-medication"
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all ${
                      healthData.onMedication ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </div>
              {healthData.onMedication && (
                <input
                  value={healthData.medicationNotes}
                  onChange={(e) => setHealthData((prev) => ({ ...prev, medicationNotes: e.target.value }))}
                  placeholder="Brief description (optional)"
                  className="w-full px-4 py-3 rounded-xl bg-[#131829] border border-[#1C2237] text-sm text-white placeholder:text-[#4A5073] focus:outline-none focus:border-[#FFB800]"
                  data-testid="input-medication-notes"
                />
              )}
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Activity Level</p>
              <div className="flex flex-col gap-2">
                {activityLevels.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setHealthData((prev) => ({ ...prev, activityLevel: a.id }))}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left ${
                      healthData.activityLevel === a.id
                        ? "border-[#00E5A0] bg-[#00E5A0]/10"
                        : "border-[#1C2237] bg-[#131829]"
                    }`}
                    data-testid={`button-activity-${a.id}`}
                  >
                    <span className="text-xl">{a.icon}</span>
                    <div>
                      <span className="text-sm font-medium">{a.label}</span>
                      <p className="text-xs text-[#8A8FA8]">{a.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Diet Type <span className="text-[#4A5073] font-normal">(optional)</span></p>
              <div className="flex flex-wrap gap-2">
                {dietTypes.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setHealthData((prev) => ({ ...prev, dietType: prev.dietType === d.id ? "" : d.id }))}
                    className={`px-4 py-2.5 rounded-xl border-2 transition-all text-sm ${
                      healthData.dietType === d.id
                        ? "border-[#00E5A0] bg-[#00E5A0]/10"
                        : "border-[#1C2237] bg-[#131829]"
                    }`}
                    data-testid={`button-diet-${d.id}`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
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

        {step === 4 && (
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
          {step < TOTAL_STEPS - 1 ? (
            <button
              onClick={next}
              disabled={!canContinue()}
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
