import { useState, useEffect, useMemo, memo } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import timezoneData from "~/lib/timezone.json";

interface Timezone {
  countryCode: string;
  countryName: string;
  zoneName: string;
  gmtOffset: number;
  timestamp: number;
}

interface TimeComponents {
  hours: number;
  minutes: number;
  seconds: number;
}

interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function RoadComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Memoizar zonas agrupadas por offset (solo se calcula una vez)
  const groupedZones = useMemo(() => {
    const zones = timezoneData.zones as Timezone[];
    const grouped = zones.reduce((acc, zone) => {
      const offset = zone.gmtOffset;
      if (!acc[offset]) {
        acc[offset] = [];
      }
      acc[offset].push(zone);
      return acc;
    }, {} as Record<number, Timezone[]>);

    return grouped;
  }, []);

  // Memoizar offsets ordenados (solo se calcula una vez)
  const sortedOffsets = useMemo(() => {
    const getTimeUntil2026 = (gmtOffset: number): number => {
      const utcTime = Date.UTC(2026, 0, 1, 0, 0, 0);
      const zoneLocalMidnight = utcTime - gmtOffset * 1000;
      return zoneLocalMidnight - Date.now();
    };

    return Object.keys(groupedZones)
      .map(Number)
      .sort((a, b) => getTimeUntil2026(a) - getTimeUntil2026(b));
  }, [groupedZones]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Gradient Mesh Background - 2026 Theme */}
      <div className="fixed inset-0 gradient-mesh-orange opacity-20 dark:opacity-15 pointer-events-none" />
      <div className="fixed inset-0 bg-white/75 dark:bg-slate-950/85 pointer-events-none backdrop-blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl relative z-10">
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 sm:mb-20 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-slate-900 dark:text-white mb-6"
          >
            2026
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400"
          >
            Across Time Zones
          </motion.p>
        </motion.div>

        {/* Time Zones List */}
        <div className="space-y-12 sm:space-y-16">
          {sortedOffsets.map((offset, index) => (
            <ZoneGroup
              key={offset}
              offset={offset}
              zones={groupedZones[offset]}
              currentTime={currentTime}
              index={index}
            />
          ))}
        </div>

        {/* Minimal Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-center mt-32 text-xs tracking-wider text-slate-400 dark:text-slate-600"
        >
          <div className="w-12 h-px bg-slate-300 dark:bg-slate-700 mx-auto mb-4" />
          <p>LIVE</p>
        </motion.div>
      </div>
    </div>
  );
}

// Componente memoizado para grupo de zonas
const ZoneGroup = memo(function ZoneGroup({
  offset,
  zones,
  currentTime,
  index,
}: {
  offset: number;
  zones: Timezone[];
  currentTime: Date;
  index: number;
}) {
  // Calcular tiempo local para esta zona
  const timeComponents = useMemo((): TimeComponents => {
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + offset * 1000);
    return {
      hours: zoneTime.getHours(),
      minutes: zoneTime.getMinutes(),
      seconds: zoneTime.getSeconds(),
    };
  }, [currentTime, offset]);

  // Calcular countdown hasta 2026
  const countdown = useMemo((): Countdown => {
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + offset * 1000);
    const nextYear = new Date(zoneTime.getFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = nextYear.getTime() - zoneTime.getTime();

    const totalSeconds = Math.floor(diff / 1000);
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  }, [currentTime, offset]);

  // Formatear offset
  const formattedOffset = useMemo(() => {
    const hours = Math.floor(Math.abs(offset) / 3600);
    const minutes = Math.floor((Math.abs(offset) % 3600) / 60);
    const sign = offset >= 0 ? "+" : "-";
    return `UTC${sign}${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  }, [offset]);

  const isNewYearSoon = countdown.days === 0 && countdown.hours < 24;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: "easeOut",
      }}
      className="relative group"
    >
      {/* Divider Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 transition-colors duration-300" />

      <div className="pl-6 sm:pl-8 md:pl-12 pr-2 sm:pr-4 py-4 sm:py-6">
        {/* Header: Offset & Zone Count */}
        <div className="flex items-baseline justify-between mb-4 sm:mb-6">
          <div>
            <h2 className="text-xs sm:text-sm font-light tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-1">
              {formattedOffset}
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-600">
              {zones.length} {zones.length === 1 ? "zone" : "zones"}
            </p>
          </div>
        </div>

        {/* Time Display - Grande */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-baseline gap-1 sm:gap-2 font-light tabular-nums">
            <NumberFlow
              value={timeComponents.hours}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
            />
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-300 dark:text-slate-700">
              :
            </span>
            <NumberFlow
              value={timeComponents.minutes}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
            />
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-300 dark:text-slate-700">
              :
            </span>
            <NumberFlow
              value={timeComponents.seconds}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Compact Grid of Countries - Responsive */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 mb-4 sm:mb-6">
          {zones.map((zone) => (
            <ZoneItem key={zone.zoneName} zone={zone} />
          ))}
        </div>

        {/* Countdown - Minimal */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs tracking-wider">
          <div>
            <NumberFlow
              value={countdown.days}
              className="text-lg sm:text-xl font-light text-slate-600 dark:text-slate-400 block mb-0.5"
            />
            <span className="text-slate-400 dark:text-slate-600 uppercase">Days</span>
          </div>
          <div>
            <NumberFlow
              value={countdown.hours}
              format={{ minimumIntegerDigits: 2 }}
              className="text-lg sm:text-xl font-light text-slate-600 dark:text-slate-400 block mb-0.5"
            />
            <span className="text-slate-400 dark:text-slate-600 uppercase">Hours</span>
          </div>
          <div>
            <NumberFlow
              value={countdown.minutes}
              format={{ minimumIntegerDigits: 2 }}
              className="text-lg sm:text-xl font-light text-slate-600 dark:text-slate-400 block mb-0.5"
            />
            <span className="text-slate-400 dark:text-slate-600 uppercase">Min</span>
          </div>

          {isNewYearSoon && (
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="ml-auto"
            >
              <div className="w-2 h-2 rounded-full bg-primary glow-orange" />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
});

// Componente ultra simple para cada zona (memoizado)
const ZoneItem = memo(function ZoneItem({ zone }: { zone: Timezone }) {
  const getFlagUrl = (countryCode: string): string => {
    return `/flags/1x1/${countryCode.toLowerCase()}.svg`;
  };

  const cityName = zone.zoneName.split("/").pop() || zone.zoneName;

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-2 hover:border-primary/40 dark:hover:border-accent/40 hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-200 group cursor-pointer">
      {/* Flag & Country Code */}
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 flex-shrink-0">
          <img
            src={getFlagUrl(zone.countryCode)}
            alt={zone.countryName}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
        <span className="text-xs text-slate-400 dark:text-slate-600 uppercase font-light tracking-wider">
          {zone.countryCode}
        </span>
      </div>

      {/* Country Name */}
      <h3 className="text-xs font-light text-slate-900 dark:text-white truncate mb-0.5">
        {zone.countryName}
      </h3>

      {/* City */}
      <p className="text-xs text-slate-400 dark:text-slate-600 truncate">
        {cityName}
      </p>
    </div>
  );
});
