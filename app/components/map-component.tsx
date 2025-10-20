import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  Graticule,
} from "react-simple-maps";

// URL del archivo de zonas horarias local
const TIMEZONES_URL = "/data/combined-now.json";

interface TimezoneFeature {
  type: string;
  properties: {
    tzid: string;
  };
  geometry: any;
  rsmKey?: string;
}

interface TimezoneStatus {
  [tzid: string]: "celebrated" | "celebrating" | "waiting";
}

export default function MapComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timezoneStatus, setTimezoneStatus] = useState<TimezoneStatus>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Calcular el estado de cada zona horaria basado en su hora local
  useEffect(() => {
    const calculateTimezoneStatus = () => {
      const status: TimezoneStatus = {};
      const now = currentTime;

      // Para cada zona horaria, calculamos su hora local y determinamos su estado
      // Usamos Intl para obtener información de la zona horaria
      const getTimezoneStatus = (tzid: string): "celebrated" | "celebrating" | "waiting" => {
        try {
          // Obtener la hora actual en esa zona horaria
          const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: tzid,
            hour: 'numeric',
            minute: 'numeric',
            hour12: false,
          });

          const parts = formatter.formatToParts(now);
          const hour = parseInt(parts.find(p => p.type === 'hour')?.value || '0');
          const minute = parseInt(parts.find(p => p.type === 'minute')?.value || '0');

          // Obtener el día del año en esa zona
          const dateFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: tzid,
            day: 'numeric',
            month: 'numeric',
            year: 'numeric',
          });

          const dateParts = dateFormatter.formatToParts(now);
          const day = parseInt(dateParts.find(p => p.type === 'day')?.value || '1');
          const month = parseInt(dateParts.find(p => p.type === 'month')?.value || '1');
          const year = parseInt(dateParts.find(p => p.type === 'year')?.value || '2025');

          const currentYear = new Date().getFullYear();
          const nextYear = currentYear + 1;

          // Si es 1 de enero del próximo año después de las 00:30
          if (year === nextYear && month === 1 && day === 1 && (hour > 0 || minute >= 30)) {
            return "celebrated"; // Ya celebró
          }
          // Si es 31 de diciembre cerca de medianoche (23:30 - 23:59) o 1 de enero 00:00-00:29
          else if (
            (year === currentYear && month === 12 && day === 31 && hour === 23 && minute >= 30) ||
            (year === nextYear && month === 1 && day === 1 && hour === 0 && minute < 30)
          ) {
            return "celebrating"; // Celebrando ahora
          }
          // En cualquier otro caso
          else {
            return "waiting"; // Esperando
          }
        } catch {
          return "waiting";
        }
      };

      // Calcular el estado de algunas zonas principales
      // En producción, esto se haría para todas las zonas del GeoJSON
      const mainTimezones = [
        "Pacific/Auckland", "Australia/Sydney", "Asia/Tokyo", "Asia/Shanghai",
        "Asia/Dubai", "Europe/Moscow", "Europe/Paris", "Europe/London",
        "Africa/Lagos", "America/New_York", "America/Chicago", "America/Denver",
        "America/Los_Angeles", "America/Santiago", "Pacific/Honolulu"
      ];

      mainTimezones.forEach(tzid => {
        status[tzid] = getTimezoneStatus(tzid);
      });

      setTimezoneStatus(status);
    };

    calculateTimezoneStatus();
  }, [currentTime]);

  // Función para obtener el color según el estado de la zona
  const getColorByTimezone = (tzid: string): string => {
    const status = timezoneStatus[tzid] || "waiting";

    switch (status) {
      case "celebrated":
        return "#0ea5e9"; // sky-500 - Ya celebró
      case "celebrating":
        return "#f59e0b"; // amber-500 - Celebrando ahora
      case "waiting":
        return "#64748b"; // slate-500 - Esperando
      default:
        return "#64748b"; // slate-500
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-16 sm:mb-20 md:mb-24 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-slate-900 dark:text-white mb-6"
          >
            New Year Wave
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400"
          >
            Watch the world celebrate
          </motion.p>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center gap-8 mb-12 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-sky-500" />
            <span className="text-slate-700 dark:text-slate-300">Celebrated</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-slate-700 dark:text-slate-300">Celebrating</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-slate-500" />
            <span className="text-slate-700 dark:text-slate-300">Waiting</span>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="w-full bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
        >
          <ComposableMap
            projection="geoEqualEarth"
            projectionConfig={{
              scale: 160,
              center: [0, 10],
            }}
            width={800}
            height={450}
            className="w-full h-auto"
          >
            <Sphere id="sphere" stroke="#334155" strokeWidth={0.5} fill="transparent" />
            <Graticule stroke="#334155" strokeWidth={0.2} strokeOpacity={0.3} />
            <Geographies geography={TIMEZONES_URL}>
              {({ geographies }) =>
                geographies.map((geo: TimezoneFeature) => {
                  const tzid = geo.properties.tzid;
                  const fillColor = getColorByTimezone(tzid);

                  return (
                    <Geography
                      key={`${tzid}-${geo.rsmKey || Math.random()}`}
                      geography={geo}
                      fill={fillColor}
                      stroke="#1e293b"
                      strokeWidth={0.3}
                      className="transition-all duration-500 outline-none"
                      style={{
                        default: { outline: "none" },
                        hover: {
                          fill: fillColor,
                          opacity: 0.8,
                          outline: "none"
                        },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
        </motion.div>

        {/* Current Time Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-12 text-slate-500 dark:text-slate-400"
        >
          <p className="text-sm tracking-wider">
            UTC TIME: {currentTime.toUTCString()}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
