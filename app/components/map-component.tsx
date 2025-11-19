import { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  Graticule,
} from "react-simple-maps";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import { getTargetMidnightUTC } from "~/config/test-mode";

interface TimezoneProperties {
  tzid?: string;
  time_zone?: string;
  zone?: number;
}

interface TimezoneFeature {
  type: string;
  properties: TimezoneProperties;
  geometry: any;
  rsmKey?: string;
}

export default function MapComponent() {
  const [topoData, setTopoData] = useState<Topology | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Cargar el archivo TopoJSON
  useEffect(() => {
    fetch("/data/combined-with-oceans-now.json")
      .then((response) => response.json())
      .then((data) => {
        setTopoData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error loading timezone data:", error);
        setIsLoading(false);
      });
  }, []);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Convertir TopoJSON a GeoJSON and recalculate colors based on current time
  const geoData = useMemo(() => {
    if (!topoData) return null;

    // Buscar el objeto de geometrías en el TopoJSON
    const objectKey = Object.keys(topoData.objects)[0];
    const geometries = topoData.objects[objectKey] as GeometryCollection;

    return feature(topoData, geometries);
  }, [topoData, currentTime]);

  // Calcular el estado de cada zona horaria
  const getTimezoneStatus = (offsetHours: number): "celebrated" | "celebrating" | "waiting" => {
    const now = currentTime;
    const midnightUTC = getTargetMidnightUTC(offsetHours);

    const diff = now.getTime() - midnightUTC;
    const thirtyMinutes = 30 * 60 * 1000;

    if (diff >= thirtyMinutes) {
      // Ya pasó medianoche (más de 30 minutos después)
      return "celebrated";
    } else if (diff >= -thirtyMinutes && diff < thirtyMinutes) {
      // Está en la ventana de medianoche (-30min a +30min)
      return "celebrating";
    } else {
      // Aún no llega (más de 30 minutos antes)
      return "waiting";
    }
  };

  // Función para obtener el color según el estado de la zona
  const getColorByTimezone = (properties: TimezoneProperties): string => {
    let offset = 0;

    if (properties.zone !== undefined) {
      offset = properties.zone;
    } else if (properties.time_zone) {
      // Parsear strings como "UTC+5" o "UTC-3"
      const match = properties.time_zone.match(/UTC([+-]?\d+\.?\d*)/);
      if (match) {
        offset = parseFloat(match[1]);
      }
    }

    const status = getTimezoneStatus(offset);

    switch (status) {
      case "celebrated":
        return "#3b82f6"; // blue-500 - Ya pasó medianoche
      case "celebrating":
        return "#ffffff"; // white - A una hora de medianoche
      case "waiting":
        return "transparent"; // Sin pintar
      default:
        return "transparent";
    }
  };

  if (isLoading || !geoData) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
        <div className="text-slate-500 dark:text-slate-400">
          <p className="text-lg">Loading timezone map...</p>
        </div>
      </div>
    );
  }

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
            <div className="w-4 h-4 rounded-full bg-blue-500" />
            <span className="text-slate-700 dark:text-slate-300">
              Pasó medianoche
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-white border border-slate-300" />
            <span className="text-slate-700 dark:text-slate-300">
              A 1h de medianoche
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-slate-300" />
            <span className="text-slate-700 dark:text-slate-300">Esperando</span>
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
            <Sphere
              id="sphere"
              stroke="#334155"
              strokeWidth={0.5}
              fill="transparent"
            />
            <Graticule
              stroke="#334155"
              strokeWidth={0.2}
              strokeOpacity={0.3}
            />
            <Geographies geography={geoData}>
              {({ geographies }) =>
                geographies.map((geo: TimezoneFeature, index: number) => {
                  const fillColor = getColorByTimezone(geo.properties);
                  const geoId =
                    geo.properties.tzid ||
                    geo.properties.time_zone ||
                    `tz-${index}`;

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
                          outline: "none",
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

        {/* Info Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-12 text-slate-500 dark:text-slate-400"
        >
          <p className="text-sm tracking-wider">
            Hora actual UTC: {currentTime.toUTCString()}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
