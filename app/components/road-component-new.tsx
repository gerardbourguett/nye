import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import NumberFlow from "@number-flow/react";
import { LayoutGrid, LayoutList } from "lucide-react";

// ========================================
// 🧪 TEST CONFIGURATION
// ========================================
// Change this to test the component with different dates
const TEST_MODE = true;
const TEST_TARGET_DATE = {
  year: 2025,
  month: 10, // 0-indexed: 10 = November
  day: 20,
};
// ========================================

interface ActiveZone {
  tzid: string;
  offset: number;
  status: "celebrating" | "next-up" | "upcoming";
  timeUntilMidnight: number;
  currentTime: Date;
  cities: string[];
}

type ViewMode = "cards" | "timeline";

export default function RoadComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>("cards");

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Calculate timezone offset from IANA timezone ID
  const getTimezoneOffset = (tzid: string): number => {
    try {
      const now = new Date();
      const utcDate = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
      const tzDate = new Date(now.toLocaleString("en-US", { timeZone: tzid }));
      const offset = (tzDate.getTime() - utcDate.getTime()) / (1000 * 60 * 60);
      return Math.round(offset * 2) / 2;
    } catch {
      return 0;
    }
  };

  // Get major cities for a timezone
  const getCitiesForTimezone = (tzid: string): string[] => {
    const cityMap: Record<string, string[]> = {
      "Pacific/Kiritimati": ["Kiritimati"],
      "Pacific/Chatham": ["Chatham Islands"],
      "Pacific/Auckland": ["Auckland", "Wellington"],
      "Pacific/Fiji": ["Suva"],
      "Australia/Sydney": ["Sydney", "Melbourne"],
      "Australia/Brisbane": ["Brisbane"],
      "Australia/Adelaide": ["Adelaide"],
      "Asia/Tokyo": ["Tokyo", "Osaka", "Seoul"],
      "Asia/Shanghai": ["Beijing", "Shanghai", "Hong Kong", "Taipei"],
      "Asia/Singapore": ["Singapore"],
      "Asia/Bangkok": ["Bangkok", "Jakarta"],
      "Asia/Dhaka": ["Dhaka"],
      "Asia/Kolkata": ["Mumbai", "Delhi", "Bangalore"],
      "Asia/Dubai": ["Dubai", "Abu Dhabi"],
      "Europe/Moscow": ["Moscow"],
      "Africa/Cairo": ["Cairo", "Nairobi", "Addis Ababa"],
      "Africa/Johannesburg": ["Johannesburg", "Cape Town"],
      "Europe/Paris": ["Paris", "Berlin", "Rome", "Madrid"],
      "Europe/London": ["London", "Dublin"],
      "Africa/Lagos": ["Lagos", "Kinshasa", "Luanda"],
      "America/New_York": ["New York", "Miami", "Toronto"],
      "America/Chicago": ["Chicago", "Houston", "Mexico City"],
      "America/Denver": ["Denver"],
      "America/Los_Angeles": ["Los Angeles", "San Francisco", "Seattle"],
      "America/Anchorage": ["Anchorage"],
      "Pacific/Honolulu": ["Honolulu"],
      "America/Sao_Paulo": ["São Paulo", "Rio de Janeiro"],
      "America/Santiago": ["Santiago", "Buenos Aires"],
    };

    return cityMap[tzid] || [tzid.split("/").pop() || tzid];
  };

  // Calculate active zones
  const activeZones = useMemo((): ActiveZone[] => {
    const zones: ActiveZone[] = [];
    const processed = new Set<string>();

    // Get all IANA timezones
    const allTimezones = Intl.supportedValuesOf('timeZone');

    allTimezones.forEach((tzid) => {
      if (!tzid || processed.has(tzid) || tzid.startsWith("Etc/GMT")) return;
      processed.add(tzid);

      try {
        const offset = getTimezoneOffset(tzid);
        const zoneTime = new Date(
          currentTime.toLocaleString("en-US", { timeZone: tzid })
        );

        // Calculate time until next midnight (or test target date)
        const nextMidnight = new Date(zoneTime);

        if (TEST_MODE) {
          // Use test target date
          nextMidnight.setFullYear(TEST_TARGET_DATE.year);
          nextMidnight.setMonth(TEST_TARGET_DATE.month);
          nextMidnight.setDate(TEST_TARGET_DATE.day);
          nextMidnight.setHours(0, 0, 0, 0);
        } else {
          // Use actual New Year 2026
          nextMidnight.setFullYear(2026);
          nextMidnight.setMonth(0); // January (0-indexed)
          nextMidnight.setDate(1);
          nextMidnight.setHours(0, 0, 0, 0);
        }

        const timeUntil = nextMidnight.getTime() - zoneTime.getTime();

        // Determine status
        let status: "celebrating" | "next-up" | "upcoming";
        const hours = zoneTime.getHours();
        const minutes = zoneTime.getMinutes();

        if ((hours === 23 && minutes >= 30) || (hours === 0 && minutes < 30)) {
          status = "celebrating";
        } else if (timeUntil < 2 * 60 * 60 * 1000) {
          // Next 2 hours
          status = "next-up";
        } else {
          status = "upcoming";
        }

        zones.push({
          tzid,
          offset,
          status,
          timeUntilMidnight: timeUntil,
          currentTime: zoneTime,
          cities: getCitiesForTimezone(tzid),
        });
      } catch (err) {
        // Skip invalid timezones
      }
    });

    // Sort by time until midnight
    return zones.sort((a, b) => a.timeUntilMidnight - b.timeUntilMidnight);
  }, [currentTime]);

  // Filter zones by status
  const celebratingZones = activeZones.filter((z) => z.status === "celebrating");
  const nextUpZones = activeZones.filter((z) => z.status === "next-up").slice(0, 3);
  const upcomingZone = activeZones.find((z) => z.status === "upcoming");

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 gradient-mesh-sky opacity-20 dark:opacity-15 pointer-events-none" />
      <div className="fixed inset-0 bg-white/75 dark:bg-slate-950/85 pointer-events-none backdrop-blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8 text-center"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-slate-900 dark:text-white mb-4">
            The New Year Wave
          </h1>
          <p className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400">
            Live Progression Across Timezones
          </p>
          {TEST_MODE && (
            <div className="mt-4 inline-block px-4 py-2 bg-amber-500/20 border border-amber-500 rounded-lg">
              <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                🧪 TEST MODE: Targeting {TEST_TARGET_DATE.day} Nov {TEST_TARGET_DATE.year}
              </p>
            </div>
          )}

          {/* View Mode Toggle */}
          <div className="mt-6 flex items-center justify-center gap-2">
            <button
              onClick={() => setViewMode("cards")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                viewMode === "cards"
                  ? "bg-sky-500 text-white"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="text-sm font-medium">Cards</span>
            </button>
            <button
              onClick={() => setViewMode("timeline")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                viewMode === "timeline"
                  ? "bg-sky-500 text-white"
                  : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              <LayoutList className="w-4 h-4" />
              <span className="text-sm font-medium">Timeline</span>
            </button>
          </div>
        </motion.div>

        {/* Zone Display - Cards or Timeline */}
        {viewMode === "cards" ? (
          <>
            {/* Celebrating Now */}
            <AnimatePresence mode="popLayout">
              {celebratingZones.length > 0 && (
                <motion.section
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mb-12"
                >
                  <h2 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 rounded-full bg-sky-500 glow-sky"
                    />
                    Celebrating Now
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {celebratingZones.map((zone) => (
                      <ZoneCard key={zone.tzid} zone={zone} />
                    ))}
                  </div>
                </motion.section>
              )}
            </AnimatePresence>

            {/* Next Up (Within 6 hours) */}
            {nextUpZones.length > 0 && (
              <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-12"
              >
                <h2 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  Next Up (Within 2 Hours)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {nextUpZones.map((zone) => (
                    <ZoneCard key={zone.tzid} zone={zone} />
                  ))}
                </div>
              </motion.section>
            )}

            {/* Upcoming */}
            {upcomingZone && (
              <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-12"
              >
                <h2 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mb-6">
                  Next in Line
                </h2>
                <div className="max-w-2xl">
                  <ZoneCard zone={upcomingZone} />
                </div>
              </motion.section>
            )}
          </>
        ) : (
          <TimelineView zones={activeZones} currentTime={currentTime} />
        )}
      </div>
    </div>
  );
}

// Timeline View Component
function TimelineView({ zones, currentTime }: { zones: ActiveZone[]; currentTime: Date }) {
  // Show only first 10 zones for timeline view (most relevant)
  const displayZones = zones.slice(0, 10);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-12"
    >
      <h2 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mb-8 text-center">
        New Year Wave Timeline
      </h2>

      {/* Horizontal Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-sky-200 via-amber-200 to-slate-200 dark:from-sky-900 dark:via-amber-900 dark:to-slate-800 -translate-y-1/2 rounded-full" />

        {/* Timeline Items */}
        <div className="relative flex items-center justify-between gap-2 overflow-x-auto pb-4">
          {displayZones.map((zone, index) => {
            const hours = zone.currentTime.getHours();
            const minutes = zone.currentTime.getMinutes();
            const timeUntilHours = Math.floor(zone.timeUntilMidnight / (1000 * 60 * 60));

            const offsetHours = Math.floor(Math.abs(zone.offset));
            const offsetMinutes = Math.floor((Math.abs(zone.offset) % 1) * 60);
            const offsetSign = zone.offset >= 0 ? "+" : "-";
            const formattedOffset = `UTC${offsetSign}${offsetHours.toString().padStart(2, "0")}${offsetMinutes > 0 ? `:${offsetMinutes.toString().padStart(2, "0")}` : ""}`;

            return (
              <motion.div
                key={zone.tzid}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex-shrink-0 flex flex-col items-center min-w-[140px]"
              >
                {/* Status Indicator */}
                <motion.div
                  animate={
                    zone.status === "celebrating"
                      ? { scale: [1, 1.3, 1] }
                      : {}
                  }
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-6 h-6 rounded-full mb-3 z-10 ${
                    zone.status === "celebrating"
                      ? "bg-sky-500 glow-sky"
                      : zone.status === "next-up"
                      ? "bg-amber-400"
                      : "bg-slate-300 dark:bg-slate-600"
                  }`}
                />

                {/* Zone Info Card */}
                <div className="glass-sky p-3 rounded-lg border border-sky-200 dark:border-sky-900/50 text-center min-h-[180px] flex flex-col justify-between">
                  {/* Cities */}
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                      {formattedOffset}
                    </p>
                    <p className="text-sm font-light text-slate-900 dark:text-white mb-2 line-clamp-2">
                      {zone.cities.slice(0, 2).join(", ")}
                    </p>
                  </div>

                  {/* Current Time */}
                  <div className="flex items-baseline gap-0.5 justify-center tabular-nums mb-2">
                    <NumberFlow
                      value={hours}
                      format={{ minimumIntegerDigits: 2 }}
                      className="text-2xl font-light text-slate-900 dark:text-white"
                    />
                    <span className="text-2xl text-slate-300 dark:text-slate-700">:</span>
                    <NumberFlow
                      value={minutes}
                      format={{ minimumIntegerDigits: 2 }}
                      className="text-2xl font-light text-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Time Until */}
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {zone.status === "celebrating" ? (
                      <span className="font-medium text-sky-600 dark:text-sky-400">🎉 Celebrating!</span>
                    ) : (
                      <span>{timeUntilHours}h until NY</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline Legend */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-sky-500" />
            <span className="text-xs text-slate-600 dark:text-slate-400">Celebrating</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-amber-400" />
            <span className="text-xs text-slate-600 dark:text-slate-400">Next 2 Hours</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="text-xs text-slate-600 dark:text-slate-400">Upcoming</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Zone Card Component
function ZoneCard({ zone }: { zone: ActiveZone }) {
  const hours = zone.currentTime.getHours();
  const minutes = zone.currentTime.getMinutes();
  const seconds = zone.currentTime.getSeconds();

  const timeUntil = {
    hours: Math.floor(zone.timeUntilMidnight / (1000 * 60 * 60)),
    minutes: Math.floor((zone.timeUntilMidnight % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((zone.timeUntilMidnight % (1000 * 60)) / 1000),
  };

  const offsetHours = Math.floor(Math.abs(zone.offset));
  const offsetMinutes = Math.floor((Math.abs(zone.offset) % 1) * 60);
  const offsetSign = zone.offset >= 0 ? "+" : "-";
  const formattedOffset = `UTC${offsetSign}${offsetHours.toString().padStart(2, "0")}${offsetMinutes > 0 ? `:${offsetMinutes.toString().padStart(2, "0")}` : ""}`;

  return (
    <motion.div
      layout
      className="glass-sky p-6 rounded-xl border border-sky-200 dark:border-sky-900/50 hover:border-sky-400 dark:hover:border-sky-600 transition-all"
    >
      {/* Timezone Info */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
          {formattedOffset}
        </h3>
        <div className="flex flex-wrap gap-2">
          {zone.cities.map((city, i) => (
            <span
              key={i}
              className="text-lg font-light text-slate-900 dark:text-white"
            >
              {city}
              {i < zone.cities.length - 1 && ","}
            </span>
          ))}
        </div>
      </div>

      {/* Current Time */}
      <div className="flex items-baseline gap-1 mb-4 tabular-nums">
        <NumberFlow
          value={hours}
          format={{ minimumIntegerDigits: 2 }}
          className="text-4xl sm:text-5xl font-light text-slate-900 dark:text-white"
        />
        <span className="text-4xl sm:text-5xl text-slate-300 dark:text-slate-700">:</span>
        <NumberFlow
          value={minutes}
          format={{ minimumIntegerDigits: 2 }}
          className="text-4xl sm:text-5xl font-light text-slate-900 dark:text-white"
        />
        <span className="text-4xl sm:text-5xl text-slate-300 dark:text-slate-700">:</span>
        <NumberFlow
          value={seconds}
          format={{ minimumIntegerDigits: 2 }}
          className="text-4xl sm:text-5xl font-light text-slate-900 dark:text-white"
        />
      </div>

      {/* Countdown */}
      <div className="flex items-center gap-4 text-xs tracking-wider">
        <div>
          <NumberFlow
            value={timeUntil.hours}
            format={{ minimumIntegerDigits: 2 }}
            className="text-lg font-light text-slate-600 dark:text-slate-400 block mb-0.5"
          />
          <span className="text-slate-400 dark:text-slate-600 uppercase">Hours</span>
        </div>
        <div>
          <NumberFlow
            value={timeUntil.minutes}
            format={{ minimumIntegerDigits: 2 }}
            className="text-lg font-light text-slate-600 dark:text-slate-400 block mb-0.5"
          />
          <span className="text-slate-400 dark:text-slate-600 uppercase">Min</span>
        </div>
        <div>
          <NumberFlow
            value={timeUntil.seconds}
            format={{ minimumIntegerDigits: 2 }}
            className="text-lg font-light text-slate-600 dark:text-slate-400 block mb-0.5"
          />
          <span className="text-slate-400 dark:text-slate-600 uppercase">Sec</span>
        </div>
      </div>
    </motion.div>
  );
}
