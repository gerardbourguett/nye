// oxlint-disable no-empty-pattern
import type { Route } from "./+types/stats";
import DashboardStats from "~/components/dashboard-stats";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Global Statistics - New Year 2026",
    description: "Real-time global statistics showing the New Year celebration wave across the planet. See how many people have celebrated, who's celebrating now, and track the wave across 8+ billion people worldwide.",
    url: "/stats",
    keywords: ["new year statistics", "global celebration stats", "population countdown", "nye 2026 data", "celebration wave"],
  });
}

export default function StatsPage() {
  return <DashboardStats />;
}
