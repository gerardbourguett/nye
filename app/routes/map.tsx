// oxlint-disable no-empty-pattern
import type { Route } from "./+types/map";
import SvgTimezoneMap from "~/components/svg-timezone-map";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New Year Wave Map | #2026Live" },
    {
      name: "description",
      content:
        "Watch the New Year celebration wave travel across the world in real-time.",
    },
  ];
}

export default function MapPage() {
  return <SvgTimezoneMap />;
}
