import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import NumberFlow from "@number-flow/react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";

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

interface TimezoneFeature {
  type: "Feature";
  properties: {
    tzid: string;
  };
  geometry: any;
}

interface ActiveZone {
  tzid: string;
  offset: number;
  status: "celebrating" | "next-up" | "upcoming";
  timeUntilMidnight: number;
  currentTime: Date;
  cities: string[];
}

export default function RoadComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [topoData, setTopoData] = useState<Topology | null>(null);
  const [tzFeatures, setTzFeatures] = useState<TimezoneFeature[]>([]);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Load TopoJSON data
  useEffect(() => {
    fetch("/data/combined-with-oceans-now.json")
      .then((res) => res.json())
      .then((data: Topology) => {
        setTopoData(data);
        // Convert TopoJSON to GeoJSON features
        const geoData = feature(
          data,
          data.objects["combined-with-oceans-now"] as GeometryCollection
        );
        setTzFeatures(geoData.features as TimezoneFeature[]);
      })
      .catch((err) => console.error("Failed to load timezone data:", err));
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
    if (tzFeatures.length === 0) return [];

    const zones: ActiveZone[] = [];
    const processed = new Set<string>();

    tzFeatures.forEach((feature) => {
      const tzid = feature.properties.tzid;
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
          // Use actual next year
          nextMidnight.setHours(24, 0, 0, 0);
        }

        const timeUntil = nextMidnight.getTime() - zoneTime.getTime();

        // Determine status
        let status: "celebrating" | "next-up" | "upcoming";
        const hours = zoneTime.getHours();
        const minutes = zoneTime.getMinutes();

        if ((hours === 23 && minutes >= 30) || (hours === 0 && minutes < 30)) {
          status = "celebrating";
        } else if (timeUntil < 6 * 60 * 60 * 1000) {
          // Next 6 hours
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
  }, [tzFeatures, currentTime]);

  // Filter zones by status
  const celebratingZones = activeZones.filter((z) => z.status === "celebrating");
  const nextUpZones = activeZones.filter((z) => z.status === "next-up").slice(0, 3);
  const upcomingZone = activeZones.find((z) => z.status === "upcoming");

  // Get color for timezone on map
  const getZoneColor = (tzid: string): string => {
    const zone = activeZones.find((z) => z.tzid === tzid);
    if (!zone) return "#94a3b8"; // slate-400

    if (zone.status === "celebrating") return "#0ea5e9"; // sky-500
    if (zone.status === "next-up") return "#fbbf24"; // amber-400
    return "#cbd5e1"; // slate-300
  };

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
        </motion.div>

        {/* World Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 glass-sky p-4 sm:p-6 rounded-2xl"
        >
          <div className="w-full h-[300px] sm:h-[400px] md:h-[500px]">
            {topoData && (
              <ComposableMap
                projection="geoEqualEarth"
                projectionConfig={{
                  scale: 180,
                  center: [0, 10],
                }}
              >
                <Geographies geography={tzFeatures}>
                  {({ geographies }) =>
                    geographies.map((geo) => {
                      const tzid = geo.properties.tzid;
                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={getZoneColor(tzid)}
                          stroke="#ffffff"
                          strokeWidth={0.5}
                          style={{
                            default: { outline: "none" },
                            hover: { outline: "none", fill: "#0284c7" },
                            pressed: { outline: "none" },
                          }}
                        />
                      );
                    })
                  }
                </Geographies>
              </ComposableMap>
            )}
          </div>

          {/* Map Legend */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-sky-500" />
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Celebrating Now
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-amber-400" />
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Next 6 Hours
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Upcoming
              </span>
            </div>
          </div>
        </motion.div>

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
              Next Up (Within 6 Hours)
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
      </div>
    </div>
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
