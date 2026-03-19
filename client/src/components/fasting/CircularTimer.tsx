interface CircularTimerProps {
  progress: number;
  elapsed: string;
  target: string;
  percentage: number;
  phaseColor: string;
  size?: number;
  idle?: boolean;
  planName?: string;
}

export default function CircularTimer({
  progress,
  elapsed,
  target,
  percentage,
  phaseColor,
  size = 250,
  idle = false,
  planName,
}: CircularTimerProps) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - progress * circumference;
  const center = size / 2;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#1C2237"
          strokeWidth={strokeWidth}
        />
        {!idle && (
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={phaseColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-linear"
            style={{
              filter: `drop-shadow(0 0 8px ${phaseColor}40)`,
            }}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {idle ? (
          <>
            <span className="text-[#8A8FA8] text-lg font-medium" data-testid="text-ready">Ready to Fast</span>
            {planName && (
              <span className="text-[#4A5073] text-sm mt-1" data-testid="text-plan-name">{planName}</span>
            )}
          </>
        ) : (
          <>
            <span className="text-white text-4xl font-bold tabular-nums" data-testid="text-elapsed-time">
              {elapsed}
            </span>
            <span className="text-[#8A8FA8] text-sm mt-1">of {target}h goal</span>
            <span className="text-[#8A8FA8] text-xs mt-0.5">{percentage}%</span>
          </>
        )}
      </div>
    </div>
  );
}
