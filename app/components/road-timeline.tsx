/* Hallmark · pre-emit critique: P5 H5 E5 S5 R5 V5 */
import { memo, useEffect, useRef } from "react";
import type { Ref } from "react";
import { motion } from "motion/react";
import { Check, Clock3, Radio } from "lucide-react";
import type { TimezoneGroupWithStatus, ZoneEntry } from "~/lib/use-road-to-2027";
import { useRoadTo2027 } from "~/lib/use-road-to-2027";

const NEXT_YEAR = new Date().getFullYear() + 1;

function formatCountdown(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const total = Math.floor(ms / 1000);
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
}

function formatPending(ms: number): string {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${String(minutes).padStart(2, "0")}m` : `${minutes}m`;
}

const ZoneName = memo(function ZoneName({ zone }: { zone: ZoneEntry }) {
  return (
    <span className="flight-zone">
      <img src={`/flags/4x3/${zone.code}.svg`} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
      <span>{zone.displayName}</span>
    </span>
  );
});

const DestinationList = memo(function DestinationList({ zones }: { zones: ZoneEntry[] }) {
  const visible = zones.slice(0, 3);
  return (
    <div className="flight-destinations">
      {visible.map((zone) => <ZoneName key={zone.zoneName} zone={zone} />)}
      {zones.length > visible.length && <span className="flight-more">+{zones.length - visible.length}</span>}
    </div>
  );
});

const BoardRow = memo(function BoardRow({ group, rowRef }: { group: TimezoneGroupWithStatus; rowRef?: Ref<HTMLDivElement> }) {
  const isNext = group.status === "next";
  const isPast = group.status === "celebrated";

  return (
    <motion.div
      ref={rowRef}
      className="flight-row"
      data-status={group.status}
      layout
      initial={isNext ? { opacity: 0.5 } : false}
      animate={{ opacity: 1 }}
    >
      <div className="flight-status" aria-label={isPast ? "Celebrated" : isNext ? "Next to celebrate" : "Scheduled"}>
        {isPast ? <Check size={14} /> : isNext ? <Radio size={14} /> : <Clock3 size={13} />}
        <span>{isPast ? "Arrived" : isNext ? "Next" : "Scheduled"}</span>
      </div>
      <strong className="flight-offset">{group.label}</strong>
      <DestinationList zones={group.zones} />
      <span className="flight-local">{group.localTime}</span>
      <span className="flight-eta">{isPast ? "00:00" : isNext ? formatCountdown(group.msRemaining) : formatPending(group.msRemaining)}</span>
    </motion.div>
  );
});

const BoardHeader = memo(function BoardHeader({ celebratedCount, totalCount, nextGroup }: { celebratedCount: number; totalCount: number; nextGroup: TimezoneGroupWithStatus | null }) {
  const progress = totalCount ? (celebratedCount / totalCount) * 100 : 0;
  const lead = nextGroup?.zones[0];

  return (
    <header className="departures-header">
      <div className="departures-title">
        <p>International midnight departures</p>
        <h1>Road to {NEXT_YEAR}</h1>
      </div>

      <div className="departures-next" aria-live="polite">
        <span>Next midnight</span>
        <strong>{lead?.displayName ?? "Complete"}</strong>
        {nextGroup && <small>{nextGroup.label} · {nextGroup.localTime} local</small>}
      </div>

      <div className="departures-clock">
        <span>Time to departure</span>
        <strong>{nextGroup ? formatCountdown(nextGroup.msRemaining) : "00:00:00"}</strong>
      </div>

      <div className="departures-progress" aria-label={`${celebratedCount} of ${totalCount} timezones celebrated`}>
        <span><b>{celebratedCount}</b> / {totalCount} zones</span>
        <i><motion.span initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} /></i>
      </div>
    </header>
  );
});

export const RoadTimeline = memo(function RoadTimeline() {
  const { groups, celebratedCount, totalCount, nextGroup } = useRoadTo2027();
  const nextRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    nextRowRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [nextGroup?.gmtOffset]);

  return (
    <section className="departures-page">
      <BoardHeader celebratedCount={celebratedCount} totalCount={totalCount} nextGroup={nextGroup} />

      <div className="departures-board">
        <div className="flight-columns" aria-hidden="true">
          <span>Status</span><span>Zone</span><span>Destinations</span><span>Local</span><span>Departure</span>
        </div>
        <div className="flight-list">
          {groups.map((group) => (
            <BoardRow key={group.gmtOffset} group={group} rowRef={group.status === "next" ? nextRowRef : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
});
