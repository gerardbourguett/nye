import { memo } from "react";
import NumberFlow from "@number-flow/react";

// ── Types ────────────────────────────────────────────────────────────────────

interface ArcUnit {
  value: number;
  /** Progress ratio 0–1 */
  progress: number;
  label: string;
}

interface CountdownArcsProps {
  /** Days remaining */
  days: number;
  /** Hours remaining (0–23) */
  hours: number;
  /** Minutes remaining (0–59) */
  minutes: number;
  /** Seconds remaining (0–59) */
  seconds: number;
  /** Total days in the countdown period (for scaling the days arc). Default 365 */
  totalDays?: number;
  /** SVG size in px per arc. Default: 160 */
  size?: number;
  /** Arc stroke width in px. Default: 10 */
  strokeWidth?: number;
}

// ── Single arc cell ──────────────────────────────────────────────────────────

interface ArcCellProps {
  unit: ArcUnit;
  size: number;
  strokeWidth: number;
  /** Unique suffix for the SVG filter id (avoids id collisions when multiple instances exist) */
  filterId: string;
}

const ArcCell = memo(function ArcCell({
  unit,
  size,
  strokeWidth,
  filterId,
}: ArcCellProps) {
  const cx = size / 2;
  const cy = size / 2;
  const r = cx - strokeWidth - 8;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - unit.progress);

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative inline-flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox={`0 0 ${size} ${size}`}
          width={size}
          height={size}
        >
          <defs>
            <filter id={filterId}>
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Track */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="oklch(0.90 0.01 160 / 0.3)"
            strokeWidth={strokeWidth}
          />

          {/* Progress arc */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset: offset,
              transition: "stroke-dashoffset 0.9s cubic-bezier(0.4,0,0.2,1)",
            }}
            transform={`rotate(-90 ${cx} ${cy})`}
            filter={`url(#${filterId})`}
          />
        </svg>

        {/* Center number */}
        <div className="absolute inset-0 flex items-center justify-center">
          <NumberFlow
            value={unit.value}
            className="font-display text-3xl font-bold text-foreground tabular-nums"
          />
        </div>
      </div>

      {/* Unit label */}
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
        {unit.label}
      </span>
    </div>
  );
});

// ── Main component ───────────────────────────────────────────────────────────

export default memo(function CountdownArcs({
  days,
  hours,
  minutes,
  seconds,
  totalDays = 365,
  size = 160,
  strokeWidth = 10,
}: CountdownArcsProps) {
  const units: ArcUnit[] = [
    { value: days,    progress: Math.min(days / totalDays, 1), label: "days"    },
    { value: hours,   progress: hours / 23,                    label: "hours"   },
    { value: minutes, progress: minutes / 59,                  label: "minutes" },
    { value: seconds, progress: seconds / 59,                  label: "seconds" },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 sm:gap-6 max-sm:grid-cols-2">
      {units.map((unit) => (
        <ArcCell
          key={unit.label}
          unit={unit}
          size={size}
          strokeWidth={strokeWidth}
          filterId={`countdown-glow-${unit.label}`}
        />
      ))}
    </div>
  );
});
