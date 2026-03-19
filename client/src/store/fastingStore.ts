import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface HealthProfile {
  bodyType: string;
  medicalConditions: string[];
  onMedication: boolean;
  medicationNotes: string;
  activityLevel: string;
  dietType: string;
}

export interface UserProfile {
  name: string;
  goal: string;
  experienceLevel: string;
  weeklyTarget: number;
  dailyWaterTarget: number;
  healthProfile: HealthProfile;
  notificationPreferences: {
    milestones: boolean;
    hydration: boolean;
    dailyReminder: boolean;
    weeklySummary: boolean;
    reminderTime: string;
    hydrationInterval: number;
  };
  createdAt: string;
  onboardingCompleted: boolean;
  disclaimerAccepted: boolean;
}

export const DEFAULT_HEALTH_PROFILE: HealthProfile = {
  bodyType: "",
  medicalConditions: [],
  onMedication: false,
  medicationNotes: "",
  activityLevel: "",
  dietType: "",
};

export function normalizeHealthProfile(hp: any): HealthProfile {
  const defaults = DEFAULT_HEALTH_PROFILE;
  if (!hp || typeof hp !== "object") return { ...defaults };
  return {
    bodyType: typeof hp.bodyType === "string" ? hp.bodyType : defaults.bodyType,
    medicalConditions: Array.isArray(hp.medicalConditions) ? hp.medicalConditions : defaults.medicalConditions,
    onMedication: typeof hp.onMedication === "boolean" ? hp.onMedication : defaults.onMedication,
    medicationNotes: typeof hp.medicationNotes === "string" ? hp.medicationNotes : defaults.medicationNotes,
    activityLevel: typeof hp.activityLevel === "string" ? hp.activityLevel : defaults.activityLevel,
    dietType: typeof hp.dietType === "string" ? hp.dietType : defaults.dietType,
  };
}

export interface FastingPlan {
  id: string;
  name: string;
  fastingHours: number;
  eatingHours: number;
  level: "mild" | "moderate" | "strong" | "professional";
  isCustom: boolean;
  scheduledDays: number[];
}

export interface ActiveFast {
  id: string;
  planId: string;
  startTime: string;
  targetDuration: number;
  waterIntake: number;
  electrolyteIntake: number;
  coffeeIntake: number;
  moods: Array<{ timestamp: string; mood: string }>;
  symptoms: Array<{ timestamp: string; symptoms: string[] }>;
  notes: string;
}

export interface CompletedFast {
  id: string;
  planId: string;
  planName: string;
  startTime: string;
  endTime: string;
  targetDuration: number;
  actualDuration: number;
  waterIntake: number;
  electrolyteIntake: number;
  coffeeIntake: number;
  moods: Array<{ timestamp: string; mood: string }>;
  symptoms: Array<{ timestamp: string; symptoms: string[] }>;
  phasesReached: string[];
  highestAutophagyLevel: string;
  notes: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export const DEFAULT_PLANS: FastingPlan[] = [
  {
    id: "plan-mild-16-8",
    name: "16:8 Intermittent",
    fastingHours: 16,
    eatingHours: 8,
    level: "mild",
    isCustom: false,
    scheduledDays: [0, 1, 2, 3, 4, 5, 6],
  },
  {
    id: "plan-moderate-20-4",
    name: "20:4 Warrior",
    fastingHours: 20,
    eatingHours: 4,
    level: "moderate",
    isCustom: false,
    scheduledDays: [1, 3, 5],
  },
  {
    id: "plan-strong-36",
    name: "36-Hour Reset",
    fastingHours: 36,
    eatingHours: 0,
    level: "strong",
    isCustom: false,
    scheduledDays: [1],
  },
  {
    id: "plan-professional-48",
    name: "48-Hour Deep Reset",
    fastingHours: 48,
    eatingHours: 0,
    level: "professional",
    isCustom: false,
    scheduledDays: [],
  },
];

export const FASTING_PHASES = [
  {
    id: "blood-sugar",
    name: "Blood Sugar Normalization",
    startHour: 0,
    endHour: 4,
    icon: "🍽️",
    color: "#4A5073",
    description: "Insulin drops, blood sugar stabilizes. Your last meal is being digested.",
  },
  {
    id: "glycogen",
    name: "Glycogen Depletion",
    startHour: 4,
    endHour: 8,
    icon: "⚡",
    color: "#FFB800",
    description: "Liver glycogen stores are being used up. Energy shifts beginning.",
  },
  {
    id: "fat-burning",
    name: "Fat Burning / Ketosis",
    startHour: 8,
    endHour: 12,
    icon: "🔥",
    color: "#FF6B35",
    description: "Fat oxidation increases. Ketone production starts for brain fuel.",
  },
  {
    id: "mild-autophagy",
    name: "Mild Autophagy",
    startHour: 12,
    endHour: 16,
    icon: "🧹",
    color: "#7B61FF",
    description: "Cellular cleanup begins! Damaged proteins start being recycled.",
  },
  {
    id: "moderate-autophagy",
    name: "Moderate Autophagy",
    startHour: 16,
    endHour: 24,
    icon: "🧬",
    color: "#00E5A0",
    description: "Autophagy ramps up significantly. Growth hormone surges. Deep cellular repair underway.",
  },
  {
    id: "strong-autophagy",
    name: "Strong Autophagy",
    startHour: 24,
    endHour: 48,
    icon: "✨",
    color: "#00B4D8",
    description: "Autophagy peaks — up to 300% increase. Inflammation drops. Cellular regeneration is at its strongest.",
  },
  {
    id: "deep-renewal",
    name: "Deep Renewal",
    startHour: 48,
    endHour: Infinity,
    icon: "🔬",
    color: "#FF4757",
    description: "Stem cell regeneration may begin. FOR EXPERIENCED FASTERS WITH MEDICAL SUPERVISION ONLY.",
  },
];

interface FastingStore {
  profile: UserProfile;
  activePlan: FastingPlan;
  customPlans: FastingPlan[];
  activeFast: ActiveFast | null;
  completedFasts: CompletedFast[];
  todayChecklist: ChecklistItem[];

  setProfile: (profile: Partial<UserProfile>) => void;
  acceptDisclaimer: () => void;
  completeOnboarding: () => void;
  setActivePlan: (plan: FastingPlan) => void;
  addCustomPlan: (plan: FastingPlan) => void;
  startFast: () => void;
  endFast: () => void;
  logWater: () => void;
  logElectrolyte: () => void;
  logCoffee: () => void;
  logMood: (mood: string) => void;
  logSymptoms: (symptoms: string[]) => void;
  setFastNotes: (notes: string) => void;
  toggleChecklistItem: (id: string) => void;
  resetChecklist: () => void;
  clearAllData: () => void;
  deleteCompletedFast: (id: string) => void;
}

const defaultChecklist: ChecklistItem[] = [
  { id: "water", label: "Drink 8 glasses of water", checked: false },
  { id: "electrolytes", label: "Take electrolytes", checked: false },
  { id: "exercise", label: "Light exercise or walk", checked: false },
  { id: "journal", label: "Journal how you feel", checked: false },
];

function getCurrentPhase(elapsedHours: number) {
  for (let i = FASTING_PHASES.length - 1; i >= 0; i--) {
    if (elapsedHours >= FASTING_PHASES[i].startHour) {
      return FASTING_PHASES[i];
    }
  }
  return FASTING_PHASES[0];
}

function getPhasesReached(elapsedHours: number): string[] {
  return FASTING_PHASES.filter((p) => elapsedHours >= p.startHour).map((p) => p.id);
}

export const useFastingStore = create<FastingStore>()(
  persist(
    (set, get) => ({
      profile: {
        name: "",
        goal: "",
        experienceLevel: "",
        weeklyTarget: 4,
        dailyWaterTarget: 8,
        healthProfile: { ...DEFAULT_HEALTH_PROFILE },
        notificationPreferences: {
          milestones: true,
          hydration: true,
          dailyReminder: true,
          weeklySummary: true,
          reminderTime: "08:00",
          hydrationInterval: 2,
        },
        createdAt: new Date().toISOString(),
        onboardingCompleted: false,
        disclaimerAccepted: false,
      },
      activePlan: DEFAULT_PLANS[0],
      customPlans: [],
      activeFast: null,
      completedFasts: [],
      todayChecklist: [...defaultChecklist],

      setProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),

      acceptDisclaimer: () =>
        set((state) => ({
          profile: { ...state.profile, disclaimerAccepted: true },
        })),

      completeOnboarding: () =>
        set((state) => ({
          profile: { ...state.profile, onboardingCompleted: true },
        })),

      setActivePlan: (plan) => set({ activePlan: plan }),

      addCustomPlan: (plan) =>
        set((state) => ({
          customPlans: [...state.customPlans, plan],
        })),

      startFast: () => {
        const state = get();
        if (state.activeFast) return;
        const fast: ActiveFast = {
          id: `fast-${Date.now()}`,
          planId: state.activePlan.id,
          startTime: new Date().toISOString(),
          targetDuration: state.activePlan.fastingHours,
          waterIntake: 0,
          electrolyteIntake: 0,
          coffeeIntake: 0,
          moods: [],
          symptoms: [],
          notes: "",
        };
        set({ activeFast: fast });
      },

      endFast: () => {
        const state = get();
        if (!state.activeFast) return;
        const now = new Date();
        const start = new Date(state.activeFast.startTime);
        const durationMinutes = Math.floor((now.getTime() - start.getTime()) / 60000);
        const elapsedHours = durationMinutes / 60;
        const phase = getCurrentPhase(elapsedHours);

        const completed: CompletedFast = {
          id: state.activeFast.id,
          planId: state.activeFast.planId,
          planName: state.activePlan.name,
          startTime: state.activeFast.startTime,
          endTime: now.toISOString(),
          targetDuration: state.activeFast.targetDuration,
          actualDuration: durationMinutes,
          waterIntake: state.activeFast.waterIntake,
          electrolyteIntake: state.activeFast.electrolyteIntake,
          coffeeIntake: state.activeFast.coffeeIntake,
          moods: state.activeFast.moods,
          symptoms: state.activeFast.symptoms,
          phasesReached: getPhasesReached(elapsedHours),
          highestAutophagyLevel: phase.id,
          notes: state.activeFast.notes,
        };

        set((s) => ({
          activeFast: null,
          completedFasts: [completed, ...s.completedFasts],
        }));
      },

      logWater: () =>
        set((state) => {
          if (!state.activeFast) return state;
          return {
            activeFast: {
              ...state.activeFast,
              waterIntake: state.activeFast.waterIntake + 1,
            },
          };
        }),

      logElectrolyte: () =>
        set((state) => {
          if (!state.activeFast) return state;
          return {
            activeFast: {
              ...state.activeFast,
              electrolyteIntake: (state.activeFast.electrolyteIntake ?? 0) + 1,
            },
          };
        }),

      logCoffee: () =>
        set((state) => {
          if (!state.activeFast) return state;
          return {
            activeFast: {
              ...state.activeFast,
              coffeeIntake: (state.activeFast.coffeeIntake ?? 0) + 1,
            },
          };
        }),

      logMood: (mood) =>
        set((state) => {
          if (!state.activeFast) return state;
          return {
            activeFast: {
              ...state.activeFast,
              moods: [
                ...state.activeFast.moods,
                { timestamp: new Date().toISOString(), mood },
              ],
            },
          };
        }),

      logSymptoms: (symptoms) =>
        set((state) => {
          if (!state.activeFast) return state;
          return {
            activeFast: {
              ...state.activeFast,
              symptoms: [
                ...state.activeFast.symptoms,
                { timestamp: new Date().toISOString(), symptoms },
              ],
            },
          };
        }),

      setFastNotes: (notes) =>
        set((state) => {
          if (!state.activeFast) return state;
          return {
            activeFast: { ...state.activeFast, notes },
          };
        }),

      toggleChecklistItem: (id) =>
        set((state) => ({
          todayChecklist: state.todayChecklist.map((item) =>
            item.id === id ? { ...item, checked: !item.checked } : item
          ),
        })),

      resetChecklist: () => set({ todayChecklist: [...defaultChecklist] }),

      clearAllData: () =>
        set({
          profile: {
            name: "",
            goal: "",
            experienceLevel: "",
            weeklyTarget: 4,
            dailyWaterTarget: 8,
            healthProfile: { ...DEFAULT_HEALTH_PROFILE },
            notificationPreferences: {
              milestones: true,
              hydration: true,
              dailyReminder: true,
              weeklySummary: true,
              reminderTime: "08:00",
              hydrationInterval: 2,
            },
            createdAt: new Date().toISOString(),
            onboardingCompleted: false,
            disclaimerAccepted: false,
          },
          activePlan: DEFAULT_PLANS[0],
          customPlans: [],
          activeFast: null,
          completedFasts: [],
          todayChecklist: [...defaultChecklist],
        }),

      deleteCompletedFast: (id) =>
        set((state) => ({
          completedFasts: state.completedFasts.filter((f) => f.id !== id),
        })),
    }),
    {
      name: "autophagy-fasting-store",
      version: 2,
      migrate: (persistedState: any, version: number) => {
        const state = persistedState as any;
        if (version < 1) {
          if (state.profile) {
            state.profile.disclaimerAccepted = state.profile.disclaimerAccepted ?? false;
          }
          if (state.activeFast) {
            state.activeFast.electrolyteIntake = state.activeFast.electrolyteIntake ?? 0;
            state.activeFast.coffeeIntake = state.activeFast.coffeeIntake ?? 0;
          }
          if (state.completedFasts) {
            state.completedFasts = state.completedFasts.map((f: any) => ({
              ...f,
              electrolyteIntake: f.electrolyteIntake ?? 0,
              coffeeIntake: f.coffeeIntake ?? 0,
            }));
          }
        }
        if (version < 2) {
          if (state.profile) {
            state.profile.healthProfile = normalizeHealthProfile(state.profile.healthProfile);
          }
        }
        return state;
      },
    }
  )
);

export { getCurrentPhase, getPhasesReached };
