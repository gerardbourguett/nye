import type { Route } from "./+types/stream";
import StreamComponent from "~/components/stream-component";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Live Streams - New Year 2026",
    description: "Watch live New Year 2026 celebrations from Auckland, Sydney, Tokyo, Athens, Reykjavik, Santiago and more. Real-time broadcasts from around the world.",
    url: "/stream",
    keywords: ["new year live stream", "nye 2026 live", "fireworks live", "global celebration live", "sydney fireworks"],
  });
}

export default function Stream() {
  return <StreamComponent />;
}
