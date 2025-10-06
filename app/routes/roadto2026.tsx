import type { Route } from "./+types/roadto2026";
import RoadComponent from "~/components/road-component";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Road to 2026 | #2026Live" },
    {
      name: "description",
      content:
        "Watch the world countdown to 2026 across all time zones in real-time.",
    },
  ];
}

export default function RoadTo2026() {
  return <RoadComponent />;
}
