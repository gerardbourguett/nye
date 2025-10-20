import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  Graticule,
} from "react-simple-maps";

// URL del archivo de zonas horarias local (TopoJSON)
const TIMEZONES_URL = "/data/timezones.json";

interface TimezoneFeature {
  type: string;
  properties: {
    tzid?: string;
    time_zone?: string; // Para el formato TopoJSON (UTC+XX:XX)
    zone?: number; // Offset numérico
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

  // Calcular el estado de cada zona horaria basado en su offset UTC
  useEffect(() => {
    const calculateTimezoneStatus = () => {
      const status: TimezoneStatus = {};
      const now = currentTime;

      // Función para calcular el estado basándose en el offset UTC (en horas)
      const getStatusByOffset = (offsetHours: number): "celebrated" | "celebrating" | "waiting" => {
        // Calcular la hora local en esa zona
        const utcHours = now.getUTCHours();
        const utcMinutes = now.getUTCMinutes();
        const utcMonth = now.getUTCMonth() + 1; // 0-based
        const utcDate = now.getUTCDate();

        // Aplicar el offset
        let localHours = utcHours + offsetHours;
        let localDate = utcDate;
        let localMonth = utcMonth;

        // Ajustar si pasamos de día
        if (localHours >= 24) {
          localHours -= 24;
          localDate += 1;
        } else if (localHours < 0) {
          localHours += 24;
          localDate -= 1;
        }

        // Determinar el estado para Año Nuevo
        const currentYear = now.getFullYear();

        // Si es 1 de enero
        if (localMonth === 1 && localDate === 1) {
          // Si es después de las 00:30, ya celebró
          if (localHours > 0 || (localHours === 0 && utcMinutes >= 30)) {
            return "celebrated";
          }
          // Si es entre 00:00 y 00:29, está celebrando
          else {
            return "celebrating";
          }
        }
        // Si es 31 de diciembre
        else if (localMonth === 12 && localDate === 31) {
          // Si es después de las 23:30, está celebrando
          if (localHours === 23 && utcMinutes >= 30) {
            return "celebrating";
          }
        }

        return "waiting";
      };

      // Calcular para todos los offsets posibles (de -12 a +14)
      for (let offset = -12; offset <= 14; offset += 0.5) {
        const key = `UTC${offset >= 0 ? '+' : ''}${offset}`;
        status[key] = getStatusByOffset(offset);
      }

      setTimezoneStatus(status);
    };

    calculateTimezoneStatus();
  }, [currentTime]);

  // Función para obtener el color según el estado de la zona
  const getColorByTimezone = (properties: TimezoneFeature['properties']): string => {
    // Intentar obtener el offset de diferentes formas
    let offsetKey = "";

    if (properties.zone !== undefined) {
      // Usar el offset numérico si está disponible
      const zone = properties.zone;
      offsetKey = `UTC${zone >= 0 ? '+' : ''}${zone}`;
    } else if (properties.time_zone) {
      // Usar la cadena time_zone directamente
      offsetKey = properties.time_zone.replace('±', '+');
    } else if (properties.tzid) {
      offsetKey = properties.tzid;
    }

    const status = timezoneStatus[offsetKey] || "waiting";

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
                geographies.map((geo: TimezoneFeature, index: number) => {
                  const fillColor = getColorByTimezone(geo.properties);
                  const geoId = geo.properties.tzid || geo.properties.time_zone || `tz-${index}`;

                  return (
                    <Geography
                      key={`${geoId}-${geo.rsmKey || index}`}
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
