import { useEffect, useRef, useState } from "react";
import Globe from "globe.gl";
import { useTheme } from "~/contexts/theme-context";

interface TimezoneData {
  lat: number;
  lng: number;
  name: string;
  offset: number;
  status: "celebrated" | "celebrating" | "waiting";
}

export function Globe3D() {
  const globeRef = useRef<HTMLDivElement>(null);
  const globeInstanceRef = useRef<any>(null);
  const { template } = useTheme();
  const [timezones, setTimezones] = useState<TimezoneData[]>([]);

  // Major cities with timezones
  const majorCities = [
    { name: "Auckland", lat: -36.8485, lng: 174.7633, offset: 13 },
    { name: "Sydney", lat: -33.8688, lng: 151.2093, offset: 11 },
    { name: "Tokyo", lat: 35.6762, lng: 139.6503, offset: 9 },
    { name: "Hong Kong", lat: 22.3193, lng: 114.1694, offset: 8 },
    { name: "Singapore", lat: 1.3521, lng: 103.8198, offset: 8 },
    { name: "Dubai", lat: 25.2048, lng: 55.2708, offset: 4 },
    { name: "Moscow", lat: 55.7558, lng: 37.6173, offset: 3 },
    { name: "Paris", lat: 48.8566, lng: 2.3522, offset: 1 },
    { name: "London", lat: 51.5074, lng: -0.1278, offset: 0 },
    { name: "New York", lat: 40.7128, lng: -74.0060, offset: -5 },
    { name: "Los Angeles", lat: 34.0522, lng: -118.2437, offset: -8 },
    { name: "Honolulu", lat: 21.3099, lng: -157.8581, offset: -10 },
  ];

  // Calculate timezone status
  const calculateStatus = (offset: number): "celebrated" | "celebrating" | "waiting" => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const cityTime = new Date(utc + 3600000 * offset);

    const hours = cityTime.getHours();
    const minutes = cityTime.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    // Celebrating: 23:30 - 00:29 (30 minutes before and after midnight)
    if ((hours === 23 && minutes >= 30) || (hours === 0 && minutes < 30)) {
      return "celebrating";
    }
    // Celebrated: Past 00:30
    if (hours > 0 || (hours === 0 && minutes >= 30)) {
      return "celebrated";
    }
    // Waiting: Before 23:30
    return "waiting";
  };

  // Update timezones every minute
  useEffect(() => {
    const updateTimezones = () => {
      const updated = majorCities.map((city) => ({
        ...city,
        status: calculateStatus(city.offset),
      }));
      setTimezones(updated);
    };

    updateTimezones();
    const interval = setInterval(updateTimezones, 60000);
    return () => clearInterval(interval);
  }, []);

  // Get theme colors
  const getThemeColors = () => {
    if (template === "energetic") {
      return {
        celebrated: "#ec4899", // Magenta
        celebrating: "#fbbf24", // Yellow
        waiting: "#475569", // Slate
        atmosphere: "#8b5cf6", // Purple
        globe: "#0f172a",
      };
    } else if (template === "futuristic") {
      return {
        celebrated: "#22d3ee", // Cyan
        celebrating: "#a855f7", // Purple
        waiting: "#334155", // Slate
        atmosphere: "#22d3ee", // Cyan
        globe: "#020617",
      };
    } else {
      // Elegant (orange)
      return {
        celebrated: "#f97316", // Orange
        celebrating: "#fbbf24", // Amber
        waiting: "#475569", // Slate
        atmosphere: "#fb923c", // Orange
        globe: "#0f172a",
      };
    }
  };

  // Initialize Globe
  useEffect(() => {
    if (!globeRef.current || globeInstanceRef.current) return;

    const colors = getThemeColors();

    const globe = Globe()
      (globeRef.current)
      .globeImageUrl("//unpkg.com/three-globe/example/img/earth-night.jpg")
      .backgroundImageUrl("//unpkg.com/three-globe/example/img/night-sky.png")
      .showAtmosphere(true)
      .atmosphereColor(colors.atmosphere)
      .atmosphereAltitude(0.25);

    // Auto-rotate
    globe.controls().autoRotate = true;
    globe.controls().autoRotateSpeed = 0.5;

    // Set initial point of view
    globe.pointOfView({ lat: 20, lng: 0, altitude: 2.5 });

    globeInstanceRef.current = globe;

    return () => {
      if (globeInstanceRef.current) {
        globeInstanceRef.current = null;
      }
    };
  }, []);

  // Update points when timezones change
  useEffect(() => {
    if (!globeInstanceRef.current || timezones.length === 0) return;

    const colors = getThemeColors();

    globeInstanceRef.current
      .pointsData(timezones)
      .pointLat("lat")
      .pointLng("lng")
      .pointColor((d: any) => {
        const status = d.status;
        if (status === "celebrated") return colors.celebrated;
        if (status === "celebrating") return colors.celebrating;
        return colors.waiting;
      })
      .pointAltitude(0.01)
      .pointRadius(0.5)
      .pointLabel((d: any) => `
        <div style="background: rgba(0,0,0,0.8); padding: 8px 12px; border-radius: 8px; color: white;">
          <strong style="font-size: 14px;">${d.name}</strong><br/>
          <span style="font-size: 12px; color: ${
            d.status === "celebrated"
              ? colors.celebrated
              : d.status === "celebrating"
              ? colors.celebrating
              : colors.waiting
          };">
            ${d.status === "celebrated" ? "🎉 Happy 2026!" : d.status === "celebrating" ? "🎆 Celebrating Now!" : "⏰ Waiting..."}
          </span>
        </div>
      `);

    // Update atmosphere color based on theme
    globeInstanceRef.current.atmosphereColor(colors.atmosphere);
  }, [timezones, template]);

  return (
    <div className="relative w-full h-full">
      <div ref={globeRef} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-6 left-6 glass-orange p-4 rounded-lg shadow-lg">
        <h3 className="text-sm font-bold mb-3 text-slate-900 dark:text-white">
          New Year Status
        </h3>
        <div className="space-y-2">
          {[
            { status: "celebrated", label: "🎉 Celebrated", color: getThemeColors().celebrated },
            { status: "celebrating", label: "🎆 Celebrating", color: getThemeColors().celebrating },
            { status: "waiting", label: "⏰ Waiting", color: getThemeColors().waiting },
          ].map((item) => (
            <div key={item.status} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full shadow-lg"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-slate-700 dark:text-slate-300">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Info Card */}
      <div className="absolute top-6 right-6 glass-orange p-4 rounded-lg shadow-lg max-w-xs">
        <h3 className="text-sm font-bold mb-2 text-slate-900 dark:text-white">
          🌍 Global New Year Wave
        </h3>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          Watch as 2026 arrives around the world! Major cities light up as they
          celebrate the new year in real-time.
        </p>
      </div>
    </div>
  );
}
