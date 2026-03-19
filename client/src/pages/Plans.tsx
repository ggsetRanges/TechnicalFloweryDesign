import { useState } from "react";
import {
  useFastingStore,
  DEFAULT_PLANS,
  type FastingPlan,
} from "@/store/fastingStore";
import { Check, AlertTriangle, Plus, X } from "lucide-react";

const planDetails = [
  {
    id: "plan-mild-16-8",
    title: "The Gateway",
    subtitle: "Mild Autophagy",
    duration: "12-16 hours fasting / 8-12 hours eating",
    difficulty: "Beginner",
    diffColor: "#00E5A0",
    icon: "🌱",
    description:
      "Perfect for beginners. Skip late-night snacking or breakfast to gently activate your body's cellular cleanup.",
    benefits: [
      "Improved insulin sensitivity",
      "Mild fat burning",
      "Introduction to autophagy",
      "Easy to maintain long-term",
    ],
    tip: "Start with 12 hours and add 30 minutes each week until you reach 16.",
    safety: "Safe for most healthy adults. Stay hydrated.",
  },
  {
    id: "plan-moderate-20-4",
    title: "The Deep Clean",
    subtitle: "Moderate Autophagy",
    duration: "18-24 hours",
    difficulty: "Intermediate",
    diffColor: "#FFB800",
    icon: "🧬",
    description:
      "For experienced intermittent fasters ready to level up. This zone significantly boosts autophagy and growth hormone.",
    benefits: [
      "Significant autophagy activation",
      "Growth hormone spike (up to 5x)",
      "Stronger fat burning and ketosis",
      "Reduced inflammation markers",
    ],
    tip: "Electrolytes are essential. Add a pinch of salt to water. Light activity like walking helps.",
    safety:
      "Monitor how you feel. Break fast immediately if you experience severe dizziness or heart palpitations.",
  },
  {
    id: "plan-strong-36",
    title: "The Reset",
    subtitle: "Stronger Autophagy",
    duration: "24-48 hours",
    difficulty: "Advanced",
    diffColor: "#FF6B35",
    icon: "✨",
    description:
      "A powerful metabolic reset. Autophagy activity can increase by 300%. Your body enters deep repair mode.",
    benefits: [
      "Peak autophagy",
      "Deep immune system reset",
      "Significant reduction in inflammatory markers",
      "Enhanced mitochondrial function",
    ],
    tip: "Prepare with a low-carb meal the day before. Supplement with electrolytes. Rest is important.",
    safety:
      "Not recommended for beginners. Consult a doctor if you have any medical conditions.",
  },
  {
    id: "plan-professional-48",
    title: "The Profound Reset",
    subtitle: "Professional Only",
    duration: "48-72 hours",
    difficulty: "Expert/Medical",
    diffColor: "#FF4757",
    icon: "🔬",
    description:
      "Extended fasting for experienced practitioners under medical guidance. Research suggests deep stem cell regeneration.",
    benefits: [
      "Potential stem cell regeneration",
      "Deepest autophagy",
      "Immune system rebuild",
    ],
    tip: "Monitor blood pressure and heart rate. Have a refeeding plan ready.",
    safety:
      "⚠️ MEDICAL SUPERVISION REQUIRED. Carries serious risks including electrolyte imbalance and refeeding syndrome.",
    requiresAcknowledgment: true,
  },
];

export default function Plans() {
  const { activePlan, setActivePlan, customPlans, addCustomPlan, activeFast } = useFastingStore();
  const [selectedDetail, setSelectedDetail] = useState<string | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const [showCustom, setShowCustom] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customHours, setCustomHours] = useState(16);

  const allPlans = [...DEFAULT_PLANS, ...customPlans];
  const detail = planDetails.find((p) => p.id === selectedDetail);

  const handleSelectPlan = (plan: FastingPlan) => {
    if (activeFast) return;
    const details = planDetails.find((p) => p.id === plan.id);
    if (details?.requiresAcknowledgment && !acknowledged) {
      setSelectedDetail(plan.id);
      return;
    }
    setActivePlan(plan);
  };

  const handleCreateCustom = () => {
    if (!customName.trim()) return;
    const plan: FastingPlan = {
      id: `custom-${Date.now()}`,
      name: customName,
      fastingHours: customHours,
      eatingHours: Math.max(0, 24 - customHours),
      level: customHours >= 48 ? "professional" : customHours >= 24 ? "strong" : customHours >= 18 ? "moderate" : "mild",
      isCustom: true,
      scheduledDays: [],
    };
    addCustomPlan(plan);
    setActivePlan(plan);
    setShowCustom(false);
    setCustomName("");
    setCustomHours(16);
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white pb-24" data-testid="plans-screen">
      <div className="px-5 pt-6">
        <h1 className="text-2xl font-bold" data-testid="text-plans-title">Fasting Plans</h1>
        <p className="text-[#8A8FA8] text-sm mt-1">
          Choose a fasting protocol that matches your goals and experience
        </p>
      </div>

      <div className="px-5 mt-6 space-y-4">
        {planDetails.map((pd) => {
          const plan = allPlans.find((p) => p.id === pd.id);
          const isActive = plan && activePlan.id === plan.id;

          return (
            <div
              key={pd.id}
              className={`bg-[#131829] rounded-2xl p-5 border transition-all ${
                isActive ? "border-[#00E5A0]" : "border-[#1C2237]"
              }`}
              data-testid={`plan-card-${pd.id}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{pd.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg">{pd.subtitle}</h3>
                    <p className="text-sm text-[#8A8FA8]">{pd.title}</p>
                  </div>
                </div>
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ backgroundColor: `${pd.diffColor}20`, color: pd.diffColor }}
                >
                  {pd.difficulty}
                </span>
              </div>

              <p className="text-sm text-[#4A5073] mt-2">{pd.duration}</p>
              <p className="text-sm text-[#8A8FA8] mt-2">{pd.description}</p>

              {pd.requiresAcknowledgment && (
                <div className="mt-3 p-3 rounded-xl bg-[#FF4757]/10 border border-[#FF4757]/30">
                  <div className="flex items-center gap-2 text-[#FF4757] text-sm font-semibold">
                    <AlertTriangle className="w-4 h-4" />
                    MEDICAL SUPERVISION REQUIRED
                  </div>
                  <p className="text-xs text-[#8A8FA8] mt-1">
                    This level of fasting carries serious risks. Do NOT attempt without consulting
                    your physician.
                  </p>
                </div>
              )}

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setSelectedDetail(pd.id)}
                  className="px-4 py-2 rounded-xl bg-[#1C2237] text-sm text-[#8A8FA8] font-medium"
                  data-testid={`button-learn-more-${pd.id}`}
                >
                  Learn More
                </button>
                {plan && (
                  <button
                    onClick={() => handleSelectPlan(plan)}
                    disabled={!!activeFast}
                    className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all ${
                      isActive
                        ? "bg-[#00E5A0]/20 text-[#00E5A0]"
                        : "bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A]"
                    } disabled:opacity-40`}
                    data-testid={`button-select-${pd.id}`}
                  >
                    {isActive ? (
                      <span className="flex items-center justify-center gap-1">
                        <Check className="w-4 h-4" /> Selected
                      </span>
                    ) : (
                      "Select Plan"
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {customPlans.map((cp) => (
          <div
            key={cp.id}
            className={`bg-[#131829] rounded-2xl p-5 border transition-all ${
              activePlan.id === cp.id ? "border-[#00E5A0]" : "border-[#1C2237]"
            }`}
            data-testid={`plan-card-${cp.id}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚙️</span>
              <div>
                <h3 className="font-bold">{cp.name}</h3>
                <p className="text-sm text-[#4A5073]">
                  {cp.fastingHours}h fasting
                  {cp.eatingHours > 0 ? ` / ${cp.eatingHours}h eating` : ""}
                </p>
              </div>
            </div>
            <button
              onClick={() => handleSelectPlan(cp)}
              disabled={!!activeFast}
              className={`w-full mt-3 py-2 rounded-xl text-sm font-bold ${
                activePlan.id === cp.id
                  ? "bg-[#00E5A0]/20 text-[#00E5A0]"
                  : "bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A]"
              } disabled:opacity-40`}
              data-testid={`button-select-${cp.id}`}
            >
              {activePlan.id === cp.id ? "✓ Selected" : "Select Plan"}
            </button>
          </div>
        ))}

        <button
          onClick={() => setShowCustom(true)}
          className="w-full bg-[#131829] rounded-2xl p-5 border border-dashed border-[#1C2237] flex items-center justify-center gap-2 text-[#8A8FA8]"
          data-testid="button-create-custom"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">Create Custom Plan</span>
        </button>
      </div>

      {selectedDetail && detail && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237] max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{detail.subtitle}</h3>
              <button onClick={() => setSelectedDetail(null)} data-testid="button-close-detail">
                <X className="w-5 h-5 text-[#4A5073]" />
              </button>
            </div>
            <p className="text-[#8A8FA8] text-sm mb-4">{detail.description}</p>

            <h4 className="font-semibold text-sm text-[#00E5A0] mb-2">Benefits</h4>
            <ul className="space-y-1 mb-4">
              {detail.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-[#8A8FA8]">
                  <Check className="w-3 h-3 text-[#00E5A0]" />
                  {b}
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-sm text-[#FFB800] mb-1">Tips</h4>
            <p className="text-sm text-[#8A8FA8] mb-4">{detail.tip}</p>

            <h4 className="font-semibold text-sm text-[#FF4757] mb-1">Safety</h4>
            <p className="text-sm text-[#8A8FA8] mb-4">{detail.safety}</p>

            {detail.requiresAcknowledgment && (
              <label className="flex items-start gap-3 p-3 rounded-xl bg-[#FF4757]/10 border border-[#FF4757]/30 mb-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  className="mt-1 accent-[#FF4757]"
                  data-testid="checkbox-acknowledge"
                />
                <span className="text-xs text-[#8A8FA8]">
                  I understand this requires medical supervision and I accept all risks
                </span>
              </label>
            )}

            <button
              onClick={() => {
                const plan = allPlans.find((p) => p.id === detail.id);
                if (plan) {
                  if (detail.requiresAcknowledgment && !acknowledged) return;
                  setActivePlan(plan);
                }
                setSelectedDetail(null);
              }}
              disabled={detail.requiresAcknowledgment && !acknowledged}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold disabled:opacity-40"
              data-testid="button-select-from-detail"
            >
              Select This Plan
            </button>
          </div>
        </div>
      )}

      {showCustom && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Custom Plan</h3>
              <button onClick={() => setShowCustom(false)} data-testid="button-close-custom">
                <X className="w-5 h-5 text-[#4A5073]" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#8A8FA8] mb-1 block">Plan Name</label>
                <input
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="My Custom Fast"
                  className="w-full p-3 rounded-xl bg-[#1C2237] border border-[#1C2237] text-white placeholder:text-[#4A5073] focus:outline-none focus:border-[#00E5A0]"
                  data-testid="input-custom-name"
                />
              </div>

              <div>
                <label className="text-sm text-[#8A8FA8] mb-1 block">
                  Fasting Hours: {customHours}h
                </label>
                <input
                  type="range"
                  min={12}
                  max={72}
                  value={customHours}
                  onChange={(e) => setCustomHours(Number(e.target.value))}
                  className="w-full accent-[#00E5A0]"
                  data-testid="slider-custom-hours"
                />
                <div className="flex justify-between text-xs text-[#4A5073]">
                  <span>12h</span>
                  <span>72h</span>
                </div>
              </div>

              {customHours >= 24 && (
                <div className="p-3 rounded-xl bg-[#FFB800]/10 border border-[#FFB800]/30">
                  <p className="text-xs text-[#FFB800] font-medium">
                    ⚠️ Extended fasts over 24 hours require careful preparation and monitoring.
                    {customHours >= 48 && " Medical supervision is strongly recommended."}
                  </p>
                </div>
              )}

              <button
                onClick={handleCreateCustom}
                disabled={!customName.trim()}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold disabled:opacity-40"
                data-testid="button-save-custom"
              >
                Create Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
