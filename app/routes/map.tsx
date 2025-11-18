// oxlint-disable no-empty-pattern
import type { Route } from "./+types/map";
import SvgTimezoneMap from "~/components/svg-timezone-map";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "New Year Wave Map - 2026",
    description: "Watch the New Year 2026 celebration wave travel across the world in real-time. Interactive map showing which regions are celebrating, have celebrated, or are waiting.",
    url: "/map",
    keywords: ["new year map", "timezone map", "celebration wave", "world map 2026", "nye visualization"],
  });
}

export default function MapPage() {
  return <SvgTimezoneMap />;
}
