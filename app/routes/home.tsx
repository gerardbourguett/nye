// oxlint-disable no-empty-pattern
import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "#2026Live - New Year Countdown",
    description: "Watch the New Year 2026 celebration wave travel around the world in real-time. Join the global countdown across all time zones with live streams, maps, and statistics.",
    url: "/",
    keywords: ["new year 2026", "countdown", "live stream", "global celebration", "time zones", "nye 2026"],
  });
}

export default function Home() {
  return <Welcome />;
}
