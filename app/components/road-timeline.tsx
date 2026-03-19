import { memo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Clock, Timer } from "lucide-react";
import type { TimezoneGroupWithStatus, ZoneEntry } from "~/lib/use-road-to-2027";
import { useRoadTo2027 } from "~/lib/use-road-to-2027";

const NEXT_YEAR = new Date().getFullYear() + 1;

/** Groups with more zones than this use a scrolling ticker */
const TICKER_THRESHOLD = 4;

// ─── Formatters ───────────────────────────────────────────────────────────────

function formatCountdown(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) {
    return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
  }
  return `${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

function formatPendingIn(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  if (h > 0 && m > 0) return `in ${h}h ${m}m`;
  if (h > 0) return `in ${h}h`;
  return `in ${m}m`;
}

// ─── Zone chip: [flag] Name ───────────────────────────────────────────────────

const ZoneChip = memo(function ZoneChip({
  zone,
  size = "sm",
}: {
  zone: ZoneEntry;
  size?: "sm" | "md";
}) {
  const flagClass = size === "md" ? "w-5 h-auto" : "w-4 h-auto";
  const textClass = size === "md" ? "text-sm" : "text-xs";

  return (
    <span className="inline-flex items-center gap-1 flex-shrink-0">
      <img
        src={`/flags/4x3/${zone.code}.svg`}
        alt={zone.displayName}
        title={zone.zoneName}
        className={`${flagClass} rounded-[2px] object-cover flex-shrink-0`}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />
      <span className={`${textClass} whitespace-nowrap`}>{zone.displayName}</span>
    </span>
  );
});

// ─── Static zone list (≤ TICKER_THRESHOLD) ────────────────────────────────────

const ZoneList = memo(function ZoneList({
  zones,
  size = "sm",
  max = 3,
}: {
  zones: ZoneEntry[];
  size?: "sm" | "md";
  max?: number;
}) {
  const visible = zones.slice(0, max);
  const overflow = zones.length - max;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {visible.map((z) => (
        <ZoneChip key={z.zoneName} zone={z} size={size} />
      ))}
      {overflow > 0 && (
        <span className="text-xs text-muted-foreground/60 font-mono">
          +{overflow}
        </span>
      )}
    </div>
  );
});

// ─── Scrolling zone ticker (> TICKER_THRESHOLD) ───────────────────────────────
// Seamless loop: duplicate array → translate(-50%) → pause on hover.
// Speed is constant: px-per-item / 50 seconds.

const ZoneTicker = memo(function ZoneTicker({
  zones,
  size = "sm",
}: {
  zones: ZoneEntry[];
  size?: "sm" | "md";
}) {
  // Rough px width per chip: flag(16-20) + gap(4) + avg-chars(8)*7 + separator(20)
  const avgChars = zones.reduce((s, z) => s + z.displayName.length, 0) / zones.length;
  const charWidth = size === "md" ? 8 : 7;
  const flagWidth = size === "md" ? 20 : 16;
  const pxPerZone = flagWidth + 4 + avgChars * charWidth + 24; // +24 separator
  const totalPx = zones.length * pxPerZone;
  const duration = `${Math.max(totalPx / 50, 6)}s`;

  const doubled = [...zones, ...zones];

  return (
    <div
      className="flag-ticker-wrap overflow-hidden relative flex-1 min-w-0"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
      }}
    >
      <div
        className="flag-ticker flex items-center gap-0 whitespace-nowrap"
        style={{ animationDuration: duration }}
      >
        {doubled.map((z, i) => (
          <span key={`${z.zoneName}-${i}`} className="inline-flex items-center">
            <ZoneChip zone={z} size={size} />
            <span className="mx-3 text-muted-foreground/30 select-none text-xs">·</span>
          </span>
        ))}
      </div>
    </div>
  );
});

// ─── Smart zone display ───────────────────────────────────────────────────────

const ZoneDisplay = memo(function ZoneDisplay({
  zones,
  size = "sm",
}: {
  zones: ZoneEntry[];
  size?: "sm" | "md";
}) {
  if (zones.length > TICKER_THRESHOLD) {
    return <ZoneTicker zones={zones} size={size} />;
  }
  return (
    <div className="flex-1 min-w-0">
      <ZoneList zones={zones} size={size} max={TICKER_THRESHOLD} />
    </div>
  );
});

// ─── Rows ─────────────────────────────────────────────────────────────────────

const CelebratedRow = memo(function CelebratedRow({
  group,
}: {
  group: TimezoneGroupWithStatus;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl opacity-45 hover:opacity-65 transition-opacity">
      <div className="flex-shrink-0 w-7 flex justify-center">
        <CheckCircle2 size={14} className="text-primary" />
      </div>

      <span className="font-mono text-xs text-muted-foreground w-[68px] flex-shrink-0">
        {group.label}
      </span>

      <ZoneDisplay zones={group.zones} size="sm" />

      <span className="font-mono text-xs text-muted-foreground/70 flex-shrink-0">
        {group.localTime}
      </span>

      <span className="flex-shrink-0 text-xs">🎉</span>
    </div>
  );
});

const NextRow = memo(function NextRow({
  group,
}: {
  group: TimezoneGroupWithStatus;
}) {
  return (
    <motion.div
      className="relative flex items-center gap-3 px-4 py-4 rounded-xl border border-primary/40 bg-primary/5 dark:bg-primary/10 mx-1"
      initial={{ scale: 0.98, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="flex-shrink-0 w-7 flex justify-center">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
        </span>
      </div>

      <span className="font-mono text-sm font-semibold text-primary w-[68px] flex-shrink-0">
        {group.label}
      </span>

      <ZoneDisplay zones={group.zones} size="md" />

      <span className="font-mono text-xs text-muted-foreground flex-shrink-0">
        {group.localTime}
      </span>

      <span className="flex-shrink-0 font-mono text-sm font-bold text-primary tabular-nums">
        {formatCountdown(group.msRemaining)}
      </span>
    </motion.div>
  );
});

const PendingRow = memo(function PendingRow({
  group,
}: {
  group: TimezoneGroupWithStatus;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-muted/40 transition-colors">
      <div className="flex-shrink-0 w-7 flex justify-center">
        <Clock size={13} className="text-muted-foreground/40" />
      </div>

      <span className="font-mono text-xs text-muted-foreground w-[68px] flex-shrink-0">
        {group.label}
      </span>

      <ZoneDisplay zones={group.zones} size="sm" />

      <span className="font-mono text-xs text-muted-foreground flex-shrink-0">
        {group.localTime}
      </span>

      <span className="flex-shrink-0 text-xs text-muted-foreground font-mono">
        {formatPendingIn(group.msRemaining)}
      </span>
    </div>
  );
});

// ─── Header ───────────────────────────────────────────────────────────────────

const ProgressHeader = memo(function ProgressHeader({
  celebratedCount,
  totalCount,
}: {
  celebratedCount: number;
  totalCount: number;
}) {
  const pct = totalCount > 0 ? (celebratedCount / totalCount) * 100 : 0;

  return (
    <div className="px-4 py-5 border-b border-border">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="font-display text-xl font-semibold text-foreground">
            Road to {NEXT_YEAR}
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {celebratedCount} of {totalCount} timezone groups have rung in the new year
          </p>
        </div>
        <div className="text-right">
          <span className="font-mono text-2xl font-bold text-primary tabular-nums">
            {celebratedCount}
          </span>
          <span className="font-mono text-sm text-muted-foreground">/{totalCount}</span>
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
});

// ─── Next up banner ───────────────────────────────────────────────────────────

const NextUpBanner = memo(function NextUpBanner({
  group,
}: {
  group: TimezoneGroupWithStatus | null;
}) {
  if (!group) return null;

  return (
    <div className="sticky top-0 z-10 px-4 py-2.5 border-b border-primary/20 bg-background/95 backdrop-blur-sm flex items-center gap-3 overflow-hidden">
      <Timer size={14} className="text-primary flex-shrink-0" />
      <span className="text-xs text-muted-foreground flex-shrink-0">Next up:</span>
      <ZoneDisplay zones={group.zones} size="sm" />
      <span className="font-mono text-xs text-primary font-bold tabular-nums flex-shrink-0">
        {formatCountdown(group.msRemaining)}
      </span>
    </div>
  );
});

// ─── Main ─────────────────────────────────────────────────────────────────────

export const RoadTimeline = memo(function RoadTimeline() {
  const { groups, celebratedCount, totalCount, nextGroup } = useRoadTo2027();

  const nextRowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    nextRowRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [nextGroup?.gmtOffset]);

  return (
    <div className="flex flex-col h-full">
      <ProgressHeader celebratedCount={celebratedCount} totalCount={totalCount} />
      <NextUpBanner group={nextGroup} />

      <div className="flex-1 overflow-y-auto py-2">
        <AnimatePresence initial={false}>
          {groups.map((group) => (
            <div
              key={group.gmtOffset}
              ref={group.status === "next" ? nextRowRef : undefined}
            >
              {group.status === "celebrated" ? (
                <CelebratedRow group={group} />
              ) : group.status === "next" ? (
                <NextRow group={group} />
              ) : (
                <PendingRow group={group} />
              )}
            </div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
});
