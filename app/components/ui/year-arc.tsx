import { memo } from "react";
import NumberFlow from "@number-flow/react";

interface YearArcProps {
  progress: number;
  year: number;
}

export default memo(function YearArc({ progress, year }: YearArcProps) {
  const normalizedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="midnight-year" aria-label={`${normalizedProgress.toFixed(2)} percent through the current year`}>
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <circle className="midnight-year-track" cx="120" cy="120" r="104" />
        <circle className="midnight-year-progress" cx="120" cy="120" r="104" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - normalizedProgress} />
        <g className="midnight-year-ticks">
          {Array.from({ length: 12 }, (_, index) => <line key={index} x1="120" y1="5" x2="120" y2={index % 3 === 0 ? "14" : "10"} transform={`rotate(${index * 30} 120 120)`} />)}
        </g>
      </svg>
      <div className="midnight-year-readout">
        <span>Counting down to</span>
        <strong>{year}</strong>
        <small><NumberFlow value={normalizedProgress} format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} />% of {year - 1}</small>
      </div>
    </div>
  );
});
