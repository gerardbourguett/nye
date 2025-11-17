// oxlint-disable no-empty-pattern
import type { Route } from "./+types/stats";
import DashboardStats from "~/components/dashboard-stats";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Global Statistics | #2026Live" },
    {
      name: "description",
      content:
        "Real-time global statistics showing the New Year celebration wave across the planet. See how many people have celebrated and who's celebrating now!",
    },
  ];
}

export default function StatsPage() {
  return <DashboardStats />;
}
