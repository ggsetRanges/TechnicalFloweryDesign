import { useState } from "react";
import { useFastingStore } from "@/store/fastingStore";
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

export default function Profile() {
  const { profile, setProfile, completedFasts, clearAllData } = useFastingStore();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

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
            ⚕️ This app is for informational and tracking purposes only. It does not provide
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
    </div>
  );
}
