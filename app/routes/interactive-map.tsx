// oxlint-disable no-empty-pattern
import type { Route } from "./+types/interactive-map";
import InteractiveTimezoneMap from "~/components/interactive-timezone-map";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Interactive Timezone Map | #2026Live" },
    {
      name: "description",
      content:
        "Explore and select time zones interactively on the world map.",
    },
  ];
}

export default function InteractiveMapPage() {
  return <InteractiveTimezoneMap />;
}
