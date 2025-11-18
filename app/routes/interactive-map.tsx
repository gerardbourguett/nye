// oxlint-disable no-empty-pattern
import type { Route } from "./+types/interactive-map";
import InteractiveTimezoneMap from "~/components/interactive-timezone-map";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Interactive Timezone Map - 2026",
    description: "Explore and select time zones interactively on the world map. Click on any timezone to see detailed celebration status and countdown information.",
    url: "/interactive-map",
    keywords: ["interactive map", "timezone explorer", "world time zones", "clickable map", "time zone selector"],
  });
}

export default function InteractiveMapPage() {
  return <InteractiveTimezoneMap />;
}
