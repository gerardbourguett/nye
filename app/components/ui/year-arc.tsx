import { memo } from "react";
import NumberFlow from "@number-flow/react";

interface YearArcProps {
  /** Year completion percentage, 0–100 */
  progress: number;
  /** SVG bounding box size in px. Default: 240 */
  size?: number;
  /** Arc stroke width in px. Default: 12 */
  strokeWidth?: number;
  /** Optional subtitle below percentage */
  subtitle?: string;
}

export default memo(function YearArc({
  progress,
  size = 240,
  strokeWidth = 12,
  subtitle,
}: YearArcProps) {
  const cx = size / 2;
  const cy = size / 2;
  // r = cx - strokeWidth - 8 (8px buffer for glow bleed)
  const r = cx - strokeWidth - 8;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - progress / 100);

  return (
    <div className="flex flex-col items-center">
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
            <filter id="emeraldGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Track circle */}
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
              transition: "stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)",
            }}
            transform={`rotate(-90 ${cx} ${cy})`}
            filter="url(#emeraldGlow)"
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <NumberFlow
            value={progress}
            format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            className="font-display text-5xl font-bold text-foreground"
          />
          <span className="text-sm text-muted-foreground">%</span>
        </div>
      </div>

      {subtitle && (
        <p className="text-xs text-muted-foreground mt-1 text-center">
          {subtitle}
        </p>
      )}
    </div>
  );
});
