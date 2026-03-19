import { useState } from "react";
import { useFastingStore, type HealthProfile, DEFAULT_HEALTH_PROFILE, normalizeHealthProfile } from "@/store/fastingStore";
import {
  User,
  Target,
  Bell,
  Download,
  Trash2,
  Info,
  Shield,
  ChevronRight,
  X,
  HeartPulse,
  AlertTriangle,
} from "lucide-react";

const goalLabels: Record<string, string> = {
  cellular: "Cellular Renewal & Anti-Aging",
  weight: "Weight Management",
  mental: "Mental Clarity & Focus",
  health: "Overall Health & Longevity",
  medical: "Medical/Therapeutic",
};

const levelLabels: Record<string, string> = {
  beginner: "Complete Beginner",
  tried: "Tried It Before",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const bodyTypeLabels: Record<string, string> = {
  underweight: "Underweight",
  slim: "Slim",
  average: "Average",
  overweight: "Overweight",
  obese: "Obese",
};

const conditionLabels: Record<string, string> = {
  diabetes: "Diabetes",
  "heart-disease": "Heart Disease",
  "kidney-disease": "Kidney Disease / Dialysis",
  "high-blood-pressure": "High Blood Pressure",
  "eating-disorder": "Eating Disorder History",
  thyroid: "Thyroid Condition",
  none: "None",
};

const activityLabels: Record<string, string> = {
  sedentary: "Sedentary",
  "lightly-active": "Lightly Active",
  "moderately-active": "Moderately Active",
  "very-active": "Very Active",
};

const dietLabels: Record<string, string> = {
  standard: "Standard / Mixed",
  keto: "Keto / Low-Carb",
  vegetarian: "Vegetarian / Vegan",
  mediterranean: "Mediterranean",
  other: "Other",
};

const HIGH_RISK_CONDITIONS = ["diabetes", "heart-disease", "kidney-disease", "eating-disorder"];

const bodyTypes = [
  { id: "underweight", label: "Underweight" },
  { id: "slim", label: "Slim" },
  { id: "average", label: "Average" },
  { id: "overweight", label: "Overweight" },
  { id: "obese", label: "Obese" },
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
  { id: "sedentary", label: "Sedentary" },
  { id: "lightly-active", label: "Lightly Active" },
  { id: "moderately-active", label: "Moderately Active" },
  { id: "very-active", label: "Very Active" },
];

const dietTypes = [
  { id: "standard", label: "Standard / Mixed" },
  { id: "keto", label: "Keto / Low-Carb" },
  { id: "vegetarian", label: "Vegetarian / Vegan" },
  { id: "mediterranean", label: "Mediterranean" },
  { id: "other", label: "Other" },
];

export default function Profile() {
  const { profile, setProfile, completedFasts, clearAllData } = useFastingStore();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showHealthEditor, setShowHealthEditor] = useState(false);
  const [editHealth, setEditHealth] = useState<HealthProfile>(
    normalizeHealthProfile(profile.healthProfile)
  );

  const hp = normalizeHealthProfile(profile.healthProfile);
  const hasHighRisk = hp.medicalConditions.some((c) => HIGH_RISK_CONDITIONS.includes(c));

  const handleSaveName = () => {
    setProfile({ name: nameInput });
    setEditingName(false);
  };

  const handleExportData = () => {
    const data = {
      profile,
      completedFasts,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `autophagy-data-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearAll = () => {
    clearAllData();
    setShowClearConfirm(false);
  };

  const openHealthEditor = () => {
    setEditHealth(normalizeHealthProfile(profile.healthProfile));
    setShowHealthEditor(true);
  };

  const toggleEditCondition = (id: string) => {
    setEditHealth((prev) => {
      if (id === "none") {
        return { ...prev, medicalConditions: prev.medicalConditions.includes("none") ? [] : ["none"] };
      }
      const without = prev.medicalConditions.filter((c) => c !== "none");
      return {
        ...prev,
        medicalConditions: without.includes(id) ? without.filter((c) => c !== id) : [...without, id],
      };
    });
  };

  const saveHealthProfile = () => {
    setProfile({ healthProfile: editHealth });
    setShowHealthEditor(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-white pb-24" data-testid="profile-screen">
      <div className="px-5 pt-6">
        <h1 className="text-2xl font-bold" data-testid="text-profile-title">Profile</h1>
      </div>

      <div className="px-5 mt-6">
        <div className="bg-[#131829] rounded-2xl p-5 border border-[#1C2237] flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00E5A0] to-[#7B61FF] flex items-center justify-center text-2xl font-bold text-[#0A0E1A]">
            {profile.name ? profile.name[0].toUpperCase() : "U"}
          </div>
          <div className="flex-1">
            {editingName ? (
              <div className="flex gap-2">
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-[#1C2237] text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00E5A0]"
                  autoFocus
                  data-testid="input-name"
                />
                <button
                  onClick={handleSaveName}
                  className="px-3 py-1.5 rounded-lg bg-[#00E5A0] text-[#0A0E1A] text-sm font-medium"
                  data-testid="button-save-name"
                >
                  Save
                </button>
              </div>
            ) : (
              <button onClick={() => setEditingName(true)} className="text-left" data-testid="button-edit-name">
                <p className="font-bold text-lg">{profile.name || "Set Your Name"}</p>
                <p className="text-xs text-[#4A5073]">
                  Member since {new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </p>
              </button>
            )}
            {profile.experienceLevel && (
              <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-[#7B61FF]/20 text-[#7B61FF]">
                {levelLabels[profile.experienceLevel] || profile.experienceLevel}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 mt-6 space-y-4">
        <div className="bg-[#131829] rounded-2xl border border-[#1C2237] overflow-hidden">
          <button
            onClick={openHealthEditor}
            className="w-full p-4 flex items-center gap-3 border-b border-[#1C2237]"
            data-testid="button-edit-health-profile"
          >
            <HeartPulse className="w-5 h-5 text-[#FF6B35]" />
            <h3 className="font-semibold flex-1 text-left">Health Profile</h3>
            <ChevronRight className="w-4 h-4 text-[#4A5073]" />
          </button>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#8A8FA8]">Body Type</span>
              <span className="text-sm font-medium" data-testid="text-health-body-type">
                {bodyTypeLabels[hp.bodyType] || "Not set"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#8A8FA8]">Activity Level</span>
              <span className="text-sm font-medium" data-testid="text-health-activity">
                {activityLabels[hp.activityLevel] || "Not set"}
              </span>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-sm text-[#8A8FA8]">Conditions</span>
              <div className="text-right" data-testid="text-health-conditions">
                {hp.medicalConditions.length === 0 ? (
                  <span className="text-sm font-medium">Not set</span>
                ) : (
                  <div className="flex flex-wrap gap-1 justify-end">
                    {hp.medicalConditions.map((c) => (
                      <span
                        key={c}
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          HIGH_RISK_CONDITIONS.includes(c)
                            ? "bg-[#FF4757]/20 text-[#FF4757]"
                            : "bg-[#1C2237] text-[#8A8FA8]"
                        }`}
                      >
                        {conditionLabels[c] || c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {hp.onMedication && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#8A8FA8]">Medication</span>
                <span className="text-sm font-medium text-[#FFB800]" data-testid="text-health-medication">
                  Yes{hp.medicationNotes ? ` — ${hp.medicationNotes}` : ""}
                </span>
              </div>
            )}
            {hp.dietType && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#8A8FA8]">Diet</span>
                <span className="text-sm font-medium" data-testid="text-health-diet">
                  {dietLabels[hp.dietType] || hp.dietType}
                </span>
              </div>
            )}
            {hasHighRisk && (
              <div className="flex items-center gap-2 mt-2 px-3 py-2 rounded-lg bg-[#FF4757]/10 border border-[#FF4757]/20">
                <AlertTriangle className="w-4 h-4 text-[#FF4757] flex-shrink-0" />
                <p className="text-xs text-[#FF4757]">Consult your doctor before fasting</p>
              </div>
            )}
          </div>
        </div>

        <div className="bg-[#131829] rounded-2xl border border-[#1C2237] overflow-hidden">
          <div className="p-4 flex items-center gap-3 border-b border-[#1C2237]">
            <Target className="w-5 h-5 text-[#00E5A0]" />
            <h3 className="font-semibold">Goals</h3>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#8A8FA8]">Primary Goal</span>
              <span className="text-sm font-medium">{goalLabels[profile.goal] || "Not set"}</span>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#8A8FA8]">Weekly Fasting Target</span>
                <span className="text-sm font-medium">{profile.weeklyTarget} days</span>
              </div>
              <input
                type="range"
                min={1}
                max={7}
                value={profile.weeklyTarget}
                onChange={(e) => setProfile({ weeklyTarget: Number(e.target.value) })}
                className="w-full accent-[#00E5A0]"
                data-testid="slider-weekly-target"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#8A8FA8]">Daily Water Target</span>
                <span className="text-sm font-medium">{profile.dailyWaterTarget} glasses</span>
              </div>
              <input
                type="range"
                min={4}
                max={16}
                value={profile.dailyWaterTarget}
                onChange={(e) => setProfile({ dailyWaterTarget: Number(e.target.value) })}
                className="w-full accent-[#00B4D8]"
                data-testid="slider-water-target"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#131829] rounded-2xl border border-[#1C2237] overflow-hidden">
          <div className="p-4 flex items-center gap-3 border-b border-[#1C2237]">
            <Bell className="w-5 h-5 text-[#FFB800]" />
            <h3 className="font-semibold">Notifications</h3>
          </div>
          <div className="p-4 space-y-3">
            {[
              { key: "milestones" as const, label: "Milestone Alerts" },
              { key: "hydration" as const, label: "Hydration Reminders" },
              { key: "dailyReminder" as const, label: "Daily Reminders" },
              { key: "weeklySummary" as const, label: "Weekly Summary" },
            ].map((n) => (
              <div key={n.key} className="flex items-center justify-between">
                <span className="text-sm">{n.label}</span>
                <button
                  onClick={() =>
                    setProfile({
                      notificationPreferences: {
                        ...profile.notificationPreferences,
                        [n.key]: !profile.notificationPreferences[n.key],
                      },
                    })
                  }
                  className={`w-10 h-6 rounded-full relative transition-all ${
                    profile.notificationPreferences[n.key] ? "bg-[#00E5A0]" : "bg-[#1C2237]"
                  }`}
                  data-testid={`toggle-notif-${n.key}`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                      profile.notificationPreferences[n.key] ? "left-5" : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#131829] rounded-2xl border border-[#1C2237] overflow-hidden">
          <div className="p-4 flex items-center gap-3 border-b border-[#1C2237]">
            <Shield className="w-5 h-5 text-[#7B61FF]" />
            <h3 className="font-semibold">Data & Privacy</h3>
          </div>
          <div className="p-4 space-y-1">
            <button
              onClick={handleExportData}
              className="w-full flex items-center justify-between py-3"
              data-testid="button-export"
            >
              <div className="flex items-center gap-3">
                <Download className="w-4 h-4 text-[#00B4D8]" />
                <span className="text-sm">Export My Data</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#4A5073]" />
            </button>
            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full flex items-center justify-between py-3"
              data-testid="button-clear-data"
            >
              <div className="flex items-center gap-3">
                <Trash2 className="w-4 h-4 text-[#FF4757]" />
                <span className="text-sm text-[#FF4757]">Clear All Data</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#4A5073]" />
            </button>
          </div>
        </div>

        <button
          onClick={() => setShowAbout(true)}
          className="w-full bg-[#131829] rounded-2xl p-4 border border-[#1C2237] flex items-center justify-between"
          data-testid="button-about"
        >
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-[#8A8FA8]" />
            <span className="font-semibold">About</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#4A5073]" />
        </button>

        <div className="p-4 rounded-2xl bg-[#FF4757]/5 border border-[#FF4757]/20">
          <p className="text-xs text-[#8A8FA8] leading-relaxed">
            This app is for informational and tracking purposes only. It does not provide
            medical advice, diagnosis, or treatment. Consult your doctor before fasting,
            especially if you have any medical conditions.
          </p>
        </div>
      </div>

      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237]">
            <h3 className="text-xl font-bold text-[#FF4757] mb-2">Clear All Data?</h3>
            <p className="text-sm text-[#8A8FA8] mb-6">
              This will permanently delete all your fasting history, settings, and preferences.
              This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-3 rounded-xl bg-[#1C2237] text-white font-semibold"
                data-testid="button-cancel-clear"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 py-3 rounded-xl bg-[#FF4757] text-white font-semibold"
                data-testid="button-confirm-clear"
              >
                Delete Everything
              </button>
            </div>
          </div>
        </div>
      )}

      {showAbout && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center p-5">
          <div className="bg-[#131829] rounded-2xl p-6 w-full max-w-md border border-[#1C2237]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">About</h3>
              <button onClick={() => setShowAbout(false)} data-testid="button-close-about">
                <X className="w-5 h-5 text-[#4A5073]" />
              </button>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-[#8A8FA8]">
                <span className="font-semibold text-white">Autophagy: Longevity & Anti-Aging</span>
                <br />
                Version 1.0.0
              </p>
              <p className="text-sm text-[#8A8FA8]">
                Helping you harness the power of fasting for cellular renewal, longevity, and
                optimal health.
              </p>
              <p className="text-xs text-[#4A5073]">
                Built with care. Your health data stays on your device.
              </p>
            </div>
          </div>
        </div>
      )}

      {showHealthEditor && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-end justify-center">
          <div className="bg-[#131829] rounded-t-2xl p-6 w-full max-w-md border-t border-[#1C2237] max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold">Edit Health Profile</h3>
              <button onClick={() => setShowHealthEditor(false)} data-testid="button-close-health-editor">
                <X className="w-5 h-5 text-[#4A5073]" />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold mb-2">Body Type</p>
                <div className="flex flex-wrap gap-2">
                  {bodyTypes.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setEditHealth((prev) => ({ ...prev, bodyType: b.id }))}
                      className={`px-4 py-2 rounded-xl border-2 text-sm transition-all ${
                        editHealth.bodyType === b.id
                          ? "border-[#00E5A0] bg-[#00E5A0]/10"
                          : "border-[#1C2237] bg-[#0A0E1A]"
                      }`}
                      data-testid={`edit-body-${b.id}`}
                    >
                      {b.label}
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
                      onClick={() => toggleEditCondition(c.id)}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-sm text-left transition-all ${
                        editHealth.medicalConditions.includes(c.id)
                          ? c.risk
                            ? "border-[#FF4757] bg-[#FF4757]/10"
                            : "border-[#00E5A0] bg-[#00E5A0]/10"
                          : "border-[#1C2237] bg-[#0A0E1A]"
                      }`}
                      data-testid={`edit-condition-${c.id}`}
                    >
                      <div
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                          editHealth.medicalConditions.includes(c.id)
                            ? c.risk
                              ? "bg-[#FF4757] border-[#FF4757]"
                              : "bg-[#00E5A0] border-[#00E5A0]"
                            : "border-[#4A5073]"
                        }`}
                      >
                        {editHealth.medicalConditions.includes(c.id) && (
                          <span className="text-[10px] text-[#0A0E1A]">✓</span>
                        )}
                      </div>
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold">On medication requiring food?</p>
                  <button
                    onClick={() => setEditHealth((prev) => ({ ...prev, onMedication: !prev.onMedication, medicationNotes: prev.onMedication ? "" : prev.medicationNotes }))}
                    className={`w-12 h-7 rounded-full relative transition-all ${
                      editHealth.onMedication ? "bg-[#FFB800]" : "bg-[#1C2237]"
                    }`}
                    data-testid="edit-toggle-medication"
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all ${
                        editHealth.onMedication ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
                {editHealth.onMedication && (
                  <input
                    value={editHealth.medicationNotes}
                    onChange={(e) => setEditHealth((prev) => ({ ...prev, medicationNotes: e.target.value }))}
                    placeholder="Brief description (optional)"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A0E1A] border border-[#1C2237] text-sm text-white placeholder:text-[#4A5073] focus:outline-none focus:border-[#FFB800]"
                    data-testid="edit-input-medication-notes"
                  />
                )}
              </div>

              <div>
                <p className="text-sm font-semibold mb-2">Activity Level</p>
                <div className="flex flex-wrap gap-2">
                  {activityLevels.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setEditHealth((prev) => ({ ...prev, activityLevel: a.id }))}
                      className={`px-4 py-2 rounded-xl border-2 text-sm transition-all ${
                        editHealth.activityLevel === a.id
                          ? "border-[#00E5A0] bg-[#00E5A0]/10"
                          : "border-[#1C2237] bg-[#0A0E1A]"
                      }`}
                      data-testid={`edit-activity-${a.id}`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold mb-2">Diet Type</p>
                <div className="flex flex-wrap gap-2">
                  {dietTypes.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setEditHealth((prev) => ({ ...prev, dietType: prev.dietType === d.id ? "" : d.id }))}
                      className={`px-4 py-2 rounded-xl border-2 text-sm transition-all ${
                        editHealth.dietType === d.id
                          ? "border-[#00E5A0] bg-[#00E5A0]/10"
                          : "border-[#1C2237] bg-[#0A0E1A]"
                      }`}
                      data-testid={`edit-diet-${d.id}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={saveHealthProfile}
              className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-[#00E5A0] to-[#00B4D8] text-[#0A0E1A] font-bold text-lg"
              data-testid="button-save-health-profile"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
