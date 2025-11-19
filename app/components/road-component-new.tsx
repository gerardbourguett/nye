import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import NumberFlow from "@number-flow/react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import html2canvas from "html2canvas";
import { Download, LayoutGrid, LayoutList } from "lucide-react";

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
  continent: string;
}

type ViewMode = "cards" | "timeline";
type Continent = "Africa" | "Asia" | "Europe" | "North America" | "South America" | "Oceania" | "Antarctica";

// Map timezones to continents
const TIMEZONE_CONTINENT_MAP: Record<string, Continent> = {
  // Africa
  "Africa/Cairo": "Africa",
  "Africa/Johannesburg": "Africa",
  "Africa/Lagos": "Africa",
  "Africa/Nairobi": "Africa",
  "Africa/Casablanca": "Africa",
  "Africa/Algiers": "Africa",
  "Africa/Tunis": "Africa",
  "Africa/Tripoli": "Africa",
  "Africa/Addis_Ababa": "Africa",
  "Africa/Khartoum": "Africa",
  "Africa/Dar_es_Salaam": "Africa",
  "Africa/Maputo": "Africa",
  "Africa/Windhoek": "Africa",
  "Africa/Kinshasa": "Africa",
  "Africa/Luanda": "Africa",
  "Africa/Accra": "Africa",
  "Africa/Abidjan": "Africa",
  "Africa/Dakar": "Africa",

  // Asia
  "Asia/Tokyo": "Asia",
  "Asia/Shanghai": "Asia",
  "Asia/Singapore": "Asia",
  "Asia/Bangkok": "Asia",
  "Asia/Dhaka": "Asia",
  "Asia/Kolkata": "Asia",
  "Asia/Dubai": "Asia",
  "Asia/Seoul": "Asia",
  "Asia/Hong_Kong": "Asia",
  "Asia/Jakarta": "Asia",
  "Asia/Manila": "Asia",
  "Asia/Kuala_Lumpur": "Asia",
  "Asia/Ho_Chi_Minh": "Asia",
  "Asia/Tehran": "Asia",
  "Asia/Baghdad": "Asia",
  "Asia/Riyadh": "Asia",
  "Asia/Kuwait": "Asia",
  "Asia/Jerusalem": "Asia",
  "Asia/Beirut": "Asia",
  "Asia/Damascus": "Asia",
  "Asia/Amman": "Asia",
  "Asia/Kabul": "Asia",
  "Asia/Karachi": "Asia",
  "Asia/Tashkent": "Asia",
  "Asia/Almaty": "Asia",
  "Asia/Yekaterinburg": "Asia",
  "Asia/Omsk": "Asia",
  "Asia/Novosibirsk": "Asia",
  "Asia/Krasnoyarsk": "Asia",
  "Asia/Irkutsk": "Asia",
  "Asia/Yakutsk": "Asia",
  "Asia/Vladivostok": "Asia",
  "Asia/Magadan": "Asia",
  "Asia/Kamchatka": "Asia",

  // Europe
  "Europe/London": "Europe",
  "Europe/Paris": "Europe",
  "Europe/Berlin": "Europe",
  "Europe/Rome": "Europe",
  "Europe/Madrid": "Europe",
  "Europe/Amsterdam": "Europe",
  "Europe/Brussels": "Europe",
  "Europe/Vienna": "Europe",
  "Europe/Warsaw": "Europe",
  "Europe/Prague": "Europe",
  "Europe/Budapest": "Europe",
  "Europe/Athens": "Europe",
  "Europe/Stockholm": "Europe",
  "Europe/Oslo": "Europe",
  "Europe/Copenhagen": "Europe",
  "Europe/Helsinki": "Europe",
  "Europe/Dublin": "Europe",
  "Europe/Lisbon": "Europe",
  "Europe/Zurich": "Europe",
  "Europe/Moscow": "Europe",
  "Europe/Istanbul": "Europe",
  "Europe/Kiev": "Europe",
  "Europe/Bucharest": "Europe",
  "Europe/Sofia": "Europe",
  "Europe/Belgrade": "Europe",
  "Europe/Zagreb": "Europe",

  // North America
  "America/New_York": "North America",
  "America/Chicago": "North America",
  "America/Denver": "North America",
  "America/Los_Angeles": "North America",
  "America/Anchorage": "North America",
  "America/Phoenix": "North America",
  "America/Toronto": "North America",
  "America/Vancouver": "North America",
  "America/Mexico_City": "North America",
  "America/Monterrey": "North America",
  "America/Cancun": "North America",
  "America/Guatemala": "North America",
  "America/Tegucigalpa": "North America",
  "America/San_Salvador": "North America",
  "America/Managua": "North America",
  "America/Costa_Rica": "North America",
  "America/Panama": "North America",
  "America/Havana": "North America",
  "America/Jamaica": "North America",
  "America/Port-au-Prince": "North America",
  "America/Santo_Domingo": "North America",
  "America/Nassau": "North America",
  "America/Barbados": "North America",
  "America/Martinique": "North America",

  // South America
  "America/Sao_Paulo": "South America",
  "America/Buenos_Aires": "South America",
  "America/Santiago": "South America",
  "America/Lima": "South America",
  "America/Bogota": "South America",
  "America/Caracas": "South America",
  "America/La_Paz": "South America",
  "America/Montevideo": "South America",
  "America/Asuncion": "South America",
  "America/Guayaquil": "South America",
  "America/Paramaribo": "South America",
  "America/Cayenne": "South America",

  // Oceania
  "Pacific/Auckland": "Oceania",
  "Pacific/Fiji": "Oceania",
  "Australia/Sydney": "Oceania",
  "Australia/Melbourne": "Oceania",
  "Australia/Brisbane": "Oceania",
  "Australia/Perth": "Oceania",
  "Australia/Adelaide": "Oceania",
  "Pacific/Honolulu": "Oceania",
  "Pacific/Tahiti": "Oceania",
  "Pacific/Guam": "Oceania",
  "Pacific/Port_Moresby": "Oceania",
  "Pacific/Noumea": "Oceania",
  "Pacific/Chatham": "Oceania",
  "Pacific/Kiritimati": "Oceania",
  "Pacific/Tongatapu": "Oceania",
  "Pacific/Apia": "Oceania",
  "Pacific/Pago_Pago": "Oceania",
  "Pacific/Majuro": "Oceania",
  "Pacific/Tarawa": "Oceania",
  "Pacific/Funafuti": "Oceania",
  "Pacific/Wake": "Oceania",
  "Pacific/Wallis": "Oceania",
  "Pacific/Norfolk": "Oceania",
  "Pacific/Gambier": "Oceania",
  "Pacific/Marquesas": "Oceania",
  "Pacific/Pitcairn": "Oceania",
  "Pacific/Easter": "Oceania",
  "Australia/Eucla": "Oceania",

  // Antarctica
  "Antarctica/McMurdo": "Antarctica",
  "Antarctica/Palmer": "Antarctica",
  "Antarctica/Rothera": "Antarctica",
  "Antarctica/Syowa": "Antarctica",
  "Antarctica/Troll": "Antarctica",
  "Antarctica/Vostok": "Antarctica",
};

const getContinent = (tzid: string): Continent => {
  return TIMEZONE_CONTINENT_MAP[tzid] || "Asia";
};

export default function RoadComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [topoData, setTopoData] = useState<Topology | null>(null);
  const [tzFeatures, setTzFeatures] = useState<TimezoneFeature[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [selectedContinents, setSelectedContinents] = useState<Set<Continent>>(
    new Set(["Africa", "Asia", "Europe", "North America", "South America", "Oceania", "Antarctica"])
  );
  const mapRef = useRef<HTMLDivElement>(null);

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
          continent: getContinent(tzid),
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

    // Check if continent is selected
    if (!selectedContinents.has(zone.continent as Continent)) {
      return "#e2e8f0"; // Very light gray for unselected continents
    }

    if (zone.status === "celebrating") return "#0ea5e9"; // sky-500
    if (zone.status === "next-up") return "#fbbf24"; // amber-400
    return "#cbd5e1"; // slate-300
  };

  // Toggle continent filter
  const toggleContinent = (continent: Continent) => {
    const newSelected = new Set(selectedContinents);
    if (newSelected.has(continent)) {
      newSelected.delete(continent);
    } else {
      newSelected.add(continent);
    }
    setSelectedContinents(newSelected);
  };

  // Select all continents
  const selectAllContinents = () => {
    setSelectedContinents(new Set(["Africa", "Asia", "Europe", "North America", "South America", "Oceania", "Antarctica"]));
  };

  // Screenshot functionality
  const captureMapScreenshot = async () => {
    if (!mapRef.current) return;

    try {
      const canvas = await html2canvas(mapRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
        logging: false,
      });

      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
          link.download = `nye-2026-wave-${timestamp}.png`;
          link.href = url;
          link.click();
          URL.revokeObjectURL(url);
        }
      });
    } catch (error) {
      console.error("Failed to capture screenshot:", error);
    }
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

        {/* World Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 glass-sky p-4 sm:p-6 rounded-2xl"
          ref={mapRef}
        >
          {/* Continent Filters */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400 mr-2">
              Filter by Continent:
            </span>
            {(["Africa", "Asia", "Europe", "North America", "South America", "Oceania", "Antarctica"] as Continent[]).map((continent) => (
              <button
                key={continent}
                onClick={() => toggleContinent(continent)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  selectedContinents.has(continent)
                    ? "bg-sky-500 text-white"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}
              >
                {continent}
              </button>
            ))}
            <button
              onClick={selectAllContinents}
              className="px-3 py-1 rounded-full text-xs font-medium bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-400 dark:hover:bg-slate-600"
            >
              All
            </button>
            <button
              onClick={captureMapScreenshot}
              className="ml-auto px-3 py-1 rounded-full text-xs font-medium bg-amber-500 text-white hover:bg-amber-600 flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              Screenshot
            </button>
          </div>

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
            <span className="text-xs text-slate-600 dark:text-slate-400">Next 6 Hours</span>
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
