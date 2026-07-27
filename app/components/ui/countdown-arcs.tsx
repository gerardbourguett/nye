/* Hallmark · component: countdown clock · genre: atmospheric · theme: Midnight
 * states: live · reduced-motion · responsive
 */
import { memo } from "react";
import type { CSSProperties } from "react";
import NumberFlow from "@number-flow/react";

interface ArcUnit {
  value: number;
  progress: number;
  label: string;
}

interface CountdownArcsProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays?: number;
}

const ArcCell = memo(function ArcCell({ unit, index }: { unit: ArcUnit; index: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - unit.progress);

  return (
    <div className="midnight-dial" data-unit={unit.label}>
      <svg viewBox="0 0 128 128" role="img" aria-label={`${unit.value} ${unit.label} remaining`}>
        <circle className="midnight-dial-track" cx="64" cy="64" r={radius} />
        <circle
          className="midnight-dial-progress"
          cx="64"
          cy="64"
          r={radius}
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - unit.progress}
          style={{ "--dial-delay": `${index * 70}ms` } as CSSProperties}
        />
        <circle className="midnight-dial-origin" cx="64" cy="12" r="2.5" />
      </svg>
      <div className="midnight-dial-readout">
        <NumberFlow value={unit.value} className="midnight-dial-value" />
        <span>{unit.label}</span>
      </div>
      <span className="sr-only">Progress circumference: {Math.round(circumference)} pixels</span>
    </div>
  );
});

export default memo(function CountdownArcs({ days, hours, minutes, seconds, totalDays = 365 }: CountdownArcsProps) {
  const units: ArcUnit[] = [
    { value: days, progress: Math.min(days / totalDays, 1), label: "days" },
    { value: hours, progress: hours / 24, label: "hours" },
    { value: minutes, progress: minutes / 60, label: "minutes" },
    { value: seconds, progress: seconds / 60, label: "seconds" },
  ];

  return <div className="midnight-dials">{units.map((unit, index) => <ArcCell key={unit.label} unit={unit} index={index} />)}</div>;
});
