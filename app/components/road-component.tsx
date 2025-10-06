import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clock, Globe2, MapPin } from "lucide-react";
import timezoneData from "~/lib/timezone.json";
import { Card, CardContent } from "~/components/ui/card";

interface Timezone {
  countryCode: string;
  countryName: string;
  zoneName: string;
  gmtOffset: number;
  timestamp: number;
}

export default function RoadComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getLocalTimeForZone = (gmtOffset: number): string => {
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + gmtOffset * 1000);

    return zoneTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  };

  const getFormattedOffset = (offset: number): string => {
    const hours = Math.floor(Math.abs(offset) / 3600);
    const minutes = Math.floor((Math.abs(offset) % 3600) / 60);
    const sign = offset >= 0 ? "+" : "-";
    return `UTC${sign}${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  };

  const getFlagUrl = (countryCode: string): string => {
    return `/flags/1x1/${countryCode.toLowerCase()}.svg`;
  };

  const zones = timezoneData.zones as Timezone[];

  // Agrupar zonas por offset
  const groupedZones = zones.reduce((acc, zone) => {
    const offset = zone.gmtOffset;
    if (!acc[offset]) {
      acc[offset] = [];
    }
    acc[offset].push(zone);
    return acc;
  }, {} as Record<number, Timezone[]>);

  // Calcular cuánto falta para 2026 en cada offset
  const getTimeUntil2026 = (gmtOffset: number): number => {
    const now = new Date();
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + gmtOffset * 1000);

    const nextYear = new Date(zoneTime.getFullYear() + 1, 0, 1, 0, 0, 0);
    return nextYear.getTime() - zoneTime.getTime();
  };

  // Ordenar grupos por tiempo hasta 2026 (los más cercanos primero)
  const sortedOffsets = Object.keys(groupedZones)
    .map(Number)
    .sort((a, b) => getTimeUntil2026(a) - getTimeUntil2026(b));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const groupVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.02,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-full"
            >
              <Globe2 size={32} className="text-sky-600 dark:text-sky-400" />
            </motion.div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4">
            Road to 2026
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Watch the world count down to the new year across all time zones
          </p>

          <div className="flex items-center justify-center gap-2 mt-6 text-slate-500 dark:text-slate-400">
            <Clock size={18} />
            <span className="text-sm font-medium">Live updates every second</span>
          </div>
        </motion.div>

        {/* Time Zones by Offset */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto space-y-8"
        >
          {sortedOffsets.map((offset) => {
            const zonesInGroup = groupedZones[offset];
            const timeUntil = getTimeUntil2026(offset);
            const isNewYearSoon = timeUntil < 24 * 60 * 60 * 1000; // Menos de 24 horas

            return (
              <motion.div
                key={offset}
                variants={groupVariants}
                className="space-y-4"
              >
                {/* Group Header */}
                <div className={`flex items-center justify-between px-4 py-3 rounded-lg border-l-4 ${
                  isNewYearSoon
                    ? "bg-gradient-to-r from-sky-100 to-sky-50 dark:from-sky-900/40 dark:to-sky-900/20 border-sky-500"
                    : "bg-slate-100 dark:bg-slate-900/50 border-slate-300 dark:border-slate-700"
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      isNewYearSoon
                        ? "bg-sky-500 text-white"
                        : "bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                    }`}>
                      <Clock size={20} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        {getFormattedOffset(offset)}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {zonesInGroup.length} {zonesInGroup.length === 1 ? "zone" : "zones"}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-2xl font-mono font-bold text-sky-600 dark:text-sky-400">
                      {getLocalTimeForZone(offset)}
                    </div>
                    {isNewYearSoon && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                        <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
                        Near Midnight
                      </span>
                    )}
                  </div>
                </div>

                {/* Zones Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {zonesInGroup.map((zone, index) => (
                    <motion.div key={`${zone.zoneName}-${index}`} variants={itemVariants}>
                      <Card className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl dark:hover:shadow-sky-900/20 transition-all duration-300 hover:border-sky-300 dark:hover:border-sky-700 h-full">
                        <CardContent className="p-4">
                          {/* Country Header */}
                          <div className="flex items-center gap-3 mb-3">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700 flex-shrink-0 bg-slate-100 dark:bg-slate-800">
                              <img
                                src={getFlagUrl(zone.countryCode)}
                                alt={`${zone.countryName} flag`}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                {zone.countryName}
                              </h3>
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                <MapPin size={12} />
                                <span className="truncate">{zone.zoneName}</span>
                              </div>
                            </div>
                          </div>

                          {/* Country Code Badge */}
                          <div className="bg-slate-100 dark:bg-slate-800 rounded-md px-2 py-1 text-center">
                            <span className="text-xs text-slate-600 dark:text-slate-400 uppercase font-semibold">
                              {zone.countryCode}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-slate-500 dark:text-slate-400 text-sm"
        >
          <p>Showing {zones.length} time zones worldwide • Updated in real-time</p>
        </motion.div>
      </div>
    </div>
  );
}
