import { useEffect, useRef, useState } from "react";
import Globe from "globe.gl";
import { WORLD_CITIES, getCitiesByPopulation, type CityData } from "~/lib/world-cities-data";
import { getTargetMidnight } from "~/config/test-mode";

interface TimezoneData {
  lat: number;
  lng: number;
  name: string;
  country: string;
  tzid: string;
  offset: number;
  status: "celebrated" | "celebrating" | "waiting";
}

export function Globe3D() {
  const globeRef = useRef<HTMLDivElement>(null);
  const globeInstanceRef = useRef<any>(null);
  const [timezones, setTimezones] = useState<TimezoneData[]>([]);
  const [minPopulation, setMinPopulation] = useState(500000); // Show cities with 500k+ population

  // Calculate timezone offset from timezone ID using Intl API
  const getTimezoneOffset = (tzid: string): number => {
    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: tzid,
        timeZoneName: 'longOffset'
      });

      // Get the formatted offset (e.g., "GMT-5" or "GMT+9")
      const parts = formatter.formatToParts(now);
      const offsetPart = parts.find(part => part.type === 'timeZoneName');

      if (offsetPart && offsetPart.value) {
        // Extract offset from string like "GMT-5" or "GMT+9:30"
        const match = offsetPart.value.match(/GMT([+-])(\d+)(?::(\d+))?/);
        if (match) {
          const sign = match[1] === '+' ? 1 : -1;
          const hours = parseInt(match[2], 10);
          const minutes = match[3] ? parseInt(match[3], 10) : 0;
          return sign * (hours + minutes / 60);
        }
      }

      // Fallback: calculate offset manually
      const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
      const tzDate = new Date(now.toLocaleString('en-US', { timeZone: tzid }));
      const offset = (tzDate.getTime() - utcDate.getTime()) / (1000 * 60 * 60);
      return Math.round(offset * 2) / 2; // Round to nearest 0.5
    } catch (error) {
      console.warn(`Failed to get offset for timezone ${tzid}:`, error);
      return 0;
    }
  };

  // Calculate timezone status
  const calculateStatus = (tzid: string, offset: number): "celebrated" | "celebrating" | "waiting" => {
    try {
      const now = new Date();
      const cityTime = new Date(now.toLocaleString('en-US', { timeZone: tzid }));

      // Get target midnight for this timezone
      const targetMidnight = getTargetMidnight(cityTime);
      const timeUntilMidnight = targetMidnight.getTime() - cityTime.getTime();

      // 30 minutes window (in milliseconds)
      const thirtyMinutes = 30 * 60 * 1000;

      // Celebrating: 30 minutes before to 30 minutes after midnight
      if (timeUntilMidnight >= -thirtyMinutes && timeUntilMidnight < thirtyMinutes) {
        return "celebrating";
      }
      // Celebrated: More than 30 minutes past midnight
      if (timeUntilMidnight < -thirtyMinutes) {
        return "celebrated";
      }
      // Waiting: More than 30 minutes before midnight
      return "waiting";
    } catch (error) {
      // Fallback to manual calculation if timezone API fails
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const cityTime = new Date(utc + 3600000 * offset);

      const targetMidnight = getTargetMidnight(cityTime);
      const timeUntilMidnight = targetMidnight.getTime() - cityTime.getTime();
      const thirtyMinutes = 30 * 60 * 1000;

      if (timeUntilMidnight >= -thirtyMinutes && timeUntilMidnight < thirtyMinutes) {
        return "celebrating";
      }
      if (timeUntilMidnight < -thirtyMinutes) {
        return "celebrated";
      }
      return "waiting";
    }
  };

  // Update timezones every minute
  useEffect(() => {
    const updateTimezones = () => {
      // Get cities filtered by minimum population
      const cities = minPopulation > 0
        ? getCitiesByPopulation(minPopulation)
        : WORLD_CITIES;

      const updated: TimezoneData[] = cities.map((city: CityData) => {
        const offset = getTimezoneOffset(city.tzid);
        return {
          lat: city.lat,
          lng: city.lng,
          name: city.name,
          country: city.country,
          tzid: city.tzid,
          offset,
          status: calculateStatus(city.tzid, offset),
        };
      });

      setTimezones(updated);
    };

    updateTimezones();
    const interval = setInterval(updateTimezones, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [minPopulation]);

  // Get theme colors - Sky Blue 2026
  const getThemeColors = () => {
    return {
      celebrated: "#0ea5e9", // Sky blue
      celebrating: "#fbbf24", // Amber/Gold
      waiting: "#475569", // Slate
      atmosphere: "#38bdf8", // Light sky
      globe: "#0f172a",
    };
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

    // Set initial point of view - centered on Eurasia for better coverage of new cities
    globe.pointOfView({ lat: 40, lng: 40, altitude: 2.5 });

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
          <strong style="font-size: 14px;">${d.name}, ${d.country}</strong><br/>
          <span style="font-size: 11px; color: #94a3b8;">UTC${d.offset >= 0 ? '+' : ''}${d.offset}</span><br/>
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
  }, [timezones]);

  // Count cities by status
  const statusCounts = {
    celebrated: timezones.filter(t => t.status === "celebrated").length,
    celebrating: timezones.filter(t => t.status === "celebrating").length,
    waiting: timezones.filter(t => t.status === "waiting").length,
  };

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
            { status: "celebrated", label: "🎉 Celebrated", color: getThemeColors().celebrated, count: statusCounts.celebrated },
            { status: "celebrating", label: "🎆 Celebrating", color: getThemeColors().celebrating, count: statusCounts.celebrating },
            { status: "waiting", label: "⏰ Waiting", color: getThemeColors().waiting, count: statusCounts.waiting },
          ].map((item) => (
            <div key={item.status} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full shadow-lg"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-slate-700 dark:text-slate-300">
                  {item.label}
                </span>
              </div>
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                {item.count}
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
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
          Watch as 2026 arrives around the world! Tracking {timezones.length} major cities
          across all time zones in real-time.
        </p>

        {/* Population Filter */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
            City Size Filter:
          </label>
          <select
            value={minPopulation}
            onChange={(e) => setMinPopulation(Number(e.target.value))}
            className="w-full px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            <option value={0}>All Cities ({WORLD_CITIES.length})</option>
            <option value={500000}>Major Cities (500k+)</option>
            <option value={1000000}>Large Cities (1M+)</option>
            <option value={3000000}>Megacities (3M+)</option>
            <option value={10000000}>Global Giants (10M+)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
