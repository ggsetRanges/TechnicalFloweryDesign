import { FASTING_PHASES } from "@/store/fastingStore";
import { Check } from "lucide-react";

interface PhaseTimelineProps {
  elapsedHours: number;
  compact?: boolean;
}

export default function PhaseTimeline({ elapsedHours, compact = false }: PhaseTimelineProps) {
  return (
    <div className={`flex flex-col ${compact ? "gap-2" : "gap-3"}`}>
      {FASTING_PHASES.map((phase, i) => {
        const isPassed = elapsedHours >= phase.endHour;
        const isCurrent = elapsedHours >= phase.startHour && elapsedHours < phase.endHour;
        const isFuture = elapsedHours < phase.startHour;

        return (
          <div
            key={phase.id}
            className={`flex items-start gap-3 ${compact ? "text-sm" : ""}`}
            data-testid={`phase-${phase.id}`}
          >
            <div className="flex flex-col items-center mt-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  isPassed
                    ? "bg-[#00E5A0]/20"
                    : isCurrent
                    ? "ring-2 ring-offset-2 ring-offset-[#0A0E1A]"
                    : "bg-[#1C2237]"
                }`}
                style={{
                  borderColor: isCurrent ? phase.color : undefined,
                  ringColor: isCurrent ? phase.color : undefined,
                  backgroundColor: isCurrent ? `${phase.color}20` : undefined,
                }}
              >
                {isPassed ? (
                  <Check className="w-4 h-4 text-[#00E5A0]" />
                ) : (
                  <span>{phase.icon}</span>
                )}
              </div>
              {i < FASTING_PHASES.length - 1 && (
                <div
                  className={`w-0.5 h-6 ${
                    isPassed ? "bg-[#00E5A0]/30" : "bg-[#1C2237]"
                  }`}
                />
              )}
            </div>
            <div className={`flex-1 pb-2 ${isFuture ? "opacity-40" : ""}`}>
              <div className="flex items-center gap-2">
                <span
                  className="font-semibold"
                  style={{ color: isCurrent ? phase.color : isFuture ? "#4A5073" : "#fff" }}
                >
                  {phase.name}
                </span>
                <span className="text-xs text-[#4A5073]">{phase.startHour}h</span>
              </div>
              {!compact && (
                <p className={`text-xs mt-0.5 ${isCurrent ? "text-[#8A8FA8]" : "text-[#4A5073]"}`}>
                  {phase.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
