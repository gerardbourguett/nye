import { useState, useEffect, useCallback } from "react";
import rawData from "~/lib/timezone.json";

// gmtOffset is in seconds
const NEXT_YEAR = new Date().getFullYear() + 1;

export interface ZoneEntry {
  /** ISO 3166-1 alpha-2 lowercase for the flag, e.g. "ar" */
  code: string;
  /** IANA zone name, e.g. "America/Santiago" */
  zoneName: string;
  /** Display label: last segment of zoneName with underscores → spaces, e.g. "Santiago" */
  displayName: string;
}

export interface TimezoneGroup {
  /** Offset in seconds, e.g. 36000 for UTC+10 */
  gmtOffset: number;
  /** Human-readable label, e.g. "UTC+10" */
  label: string;
  /** All zones in this offset group, sorted by displayName */
  zones: ZoneEntry[];
  /** UTC timestamp (ms) when midnight strikes for this group */
  midnightUtcMs: number;
}

export type GroupStatus = "celebrated" | "next" | "pending";

export interface TimezoneGroupWithStatus extends TimezoneGroup {
  status: GroupStatus;
  /** ms remaining until midnight for this group (negative if already celebrated) */
  msRemaining: number;
  /** Local time string "HH:MM" for this timezone right now */
  localTime: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** "America/Indiana/Indianapolis" → "Indianapolis" */
function zoneDisplayName(zoneName: string): string {
  const parts = zoneName.split("/");
  return parts[parts.length - 1].replace(/_/g, " ");
}

// ─── Build static group list once ─────────────────────────────────────────────

function buildGroups(): TimezoneGroup[] {
  const rawZones = rawData.zones;

  // Group by gmtOffset, deduplicate by zoneName
  const offsetMap = new Map<number, Map<string, ZoneEntry>>(); // offset → Map<zoneName, ZoneEntry>
  for (const z of rawZones) {
    if (!offsetMap.has(z.gmtOffset)) {
      offsetMap.set(z.gmtOffset, new Map());
    }
    const key = z.zoneName;
    if (!offsetMap.get(z.gmtOffset)!.has(key)) {
      offsetMap.get(z.gmtOffset)!.set(key, {
        code: z.countryCode.toLowerCase(),
        zoneName: z.zoneName,
        displayName: zoneDisplayName(z.zoneName),
      });
    }
  }

  // Build groups sorted HIGH → LOW offset (UTC+14 celebrates first)
  const groups: TimezoneGroup[] = [];
  for (const [gmtOffset, zoneMap] of offsetMap.entries()) {
    const hours = gmtOffset / 3600;
    const sign = hours >= 0 ? "+" : "−";
    const absH = Math.abs(hours);
    const h = Math.floor(absH);
    const m = Math.round((absH - h) * 60);
    const label = m > 0
      ? `UTC${sign}${h}:${String(m).padStart(2, "0")}`
      : `UTC${sign}${h}`;

    const jan1UtcMs = Date.UTC(NEXT_YEAR, 0, 1, 0, 0, 0);
    const midnightUtcMs = jan1UtcMs - gmtOffset * 1000;

    const zones: ZoneEntry[] = Array.from(zoneMap.values())
      .sort((a, b) => a.displayName.localeCompare(b.displayName));

    groups.push({ gmtOffset, label, zones, midnightUtcMs });
  }

  return groups.sort((a, b) => b.gmtOffset - a.gmtOffset);
}

const STATIC_GROUPS = buildGroups();

// ─── Time helpers ─────────────────────────────────────────────────────────────

function getLocalTime(gmtOffset: number, nowMs: number): string {
  const localMs = nowMs + gmtOffset * 1000;
  const d = new Date(localMs);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function computeGroups(nowMs: number): TimezoneGroupWithStatus[] {
  const withStatus: TimezoneGroupWithStatus[] = STATIC_GROUPS.map((g) => ({
    ...g,
    msRemaining: g.midnightUtcMs - nowMs,
    localTime: getLocalTime(g.gmtOffset, nowMs),
    status: "pending" as GroupStatus,
  }));

  let nextIdx = -1;
  let minRemaining = Infinity;
  for (let i = 0; i < withStatus.length; i++) {
    const r = withStatus[i].msRemaining;
    if (r > 0 && r < minRemaining) {
      minRemaining = r;
      nextIdx = i;
    }
  }

  for (let i = 0; i < withStatus.length; i++) {
    if (withStatus[i].msRemaining <= 0) {
      withStatus[i].status = "celebrated";
    } else if (i === nextIdx) {
      withStatus[i].status = "next";
    } else {
      withStatus[i].status = "pending";
    }
  }

  return withStatus;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useRoadTo2027() {
  const [groups, setGroups] = useState<TimezoneGroupWithStatus[]>(() =>
    computeGroups(Date.now())
  );

  const tick = useCallback(() => {
    setGroups(computeGroups(Date.now()));
  }, []);

  useEffect(() => {
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tick]);

  const celebratedCount = groups.filter((g) => g.status === "celebrated").length;
  const totalCount = groups.length;
  const nextGroup = groups.find((g) => g.status === "next") ?? null;

  return { groups, celebratedCount, totalCount, nextGroup };
}
