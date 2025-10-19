import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  Graticule,
} from "react-simple-maps";

// URL del mapa mundial en TopoJSON (Natural Earth)
const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface TimezoneStatus {
  [key: string]: "celebrated" | "celebrating" | "waiting";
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

  // Calcular el estado de cada zona horaria
  useEffect(() => {
    const calculateTimezoneStatus = () => {
      const status: TimezoneStatus = {};
      const now = currentTime;
      const currentUTCHours = now.getUTCHours();
      const currentUTCMinutes = now.getUTCMinutes();

      // Por ahora, usamos una lógica simplificada basada en UTC offset
      // TODO: Implementar lógica real con datos de timezone-boundary-builder

      for (let offset = -12; offset <= 14; offset++) {
        const zoneHours = (currentUTCHours + offset + 24) % 24;

        // Si es medianoche (00:00) consideramos que está celebrando
        if (zoneHours === 0 && currentUTCMinutes < 30) {
          status[`UTC${offset >= 0 ? '+' : ''}${offset}`] = "celebrating";
        }
        // Si ya pasó medianoche (de 00:30 a 23:59)
        else if (zoneHours > 0 || (zoneHours === 0 && currentUTCMinutes >= 30)) {
          status[`UTC${offset >= 0 ? '+' : ''}${offset}`] = "celebrated";
        }
        // Si aún no llega medianoche
        else {
          status[`UTC${offset >= 0 ? '+' : ''}${offset}`] = "waiting";
        }
      }

      setTimezoneStatus(status);
    };

    calculateTimezoneStatus();
  }, [currentTime]);

  // Función para obtener el color según el estado
  const getColorByStatus = (status: "celebrated" | "celebrating" | "waiting") => {
    switch (status) {
      case "celebrated":
        return "#0ea5e9"; // sky-500 - Ya celebró
      case "celebrating":
        return "#f59e0b"; // amber-500 - Celebrando ahora
      case "waiting":
        return "#64748b"; // slate-500 - Esperando
      default:
        return "#94a3b8"; // slate-400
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
            projection="geoMercator"
            projectionConfig={{
              scale: 147,
            }}
            className="w-full h-auto"
          >
            <Sphere id="sphere" stroke="#e2e8f0" strokeWidth={0.5} fill="transparent" />
            <Graticule stroke="#e2e8f0" strokeWidth={0.3} />
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#94a3b8"
                    stroke="#fff"
                    strokeWidth={0.5}
                    className="transition-all duration-300 hover:fill-sky-300 cursor-pointer"
                  />
                ))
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
