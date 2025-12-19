import type { Route } from "./+types/celebrating";
import CelebratingNow from "~/components/celebrating-now";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Celebrating Now - Live New Year 2026",
    description: "Watch zones around the world celebrating New Year 2026 right now! Real-time countdowns and live celebration status for every timezone entering the new year.",
    url: "/celebrating",
    keywords: ["celebrating now", "live new year", "nye 2026 live", "real-time countdown", "global celebration", "timezone celebrations"],
  });
}

export default function CelebratingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-transparent to-accent/5 dark:from-accent/5 dark:to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 md:py-24 max-w-7xl">
          <div className="text-center">
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-slate-900 dark:text-white mb-6">
              New Year 2026
            </h1>
            <div className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-8" />
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Experience the global celebration wave in real-time as different time zones welcome the new year
            </p>
          </div>
        </div>
      </div>

      {/* Celebrating Now Component */}
      <CelebratingNow />

      {/* Info Section */}
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 max-w-4xl">
        <div className="glass-orange rounded-2xl p-6 sm:p-8 md:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-400">
            <p>
              This page shows all time zones that are currently within 30 minutes of midnight on New Year's Eve (before or after).
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong className="text-slate-900 dark:text-white">Counting Down:</strong> Zones preparing to celebrate (less than 30 minutes until midnight)
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">Celebrating:</strong> Zones that have just entered the new year (less than 30 minutes past midnight)
              </li>
            </ul>
            <p className="text-sm pt-4 border-t border-slate-200 dark:border-slate-800">
              Watch as the celebration wave travels across the globe, zone by zone, hour by hour. The new year arrives first in the Pacific islands and sweeps westward around the world!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
