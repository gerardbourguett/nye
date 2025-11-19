import type { Route } from "./+types/roadto2026";
import RoadComponent from "~/components/road-component-new";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Road to 2026 - All Time Zones",
    description: "Watch the world countdown to 2026 across all 38+ time zones in real-time. See when each region celebrates New Year with live countdowns and flags.",
    url: "/roadto2026",
    keywords: ["time zones", "global countdown", "new year 2026", "world clock", "timezone countdown"],
  });
}

export default function RoadTo2026() {
  return <RoadComponent />;
}
