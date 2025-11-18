import type { Route } from "./+types/stream";
import MultiStreamViewer from "~/components/multi-stream-viewer";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Multi-Stream Viewer - New Year 2026",
    description: "Watch multiple New Year 2026 celebrations simultaneously! Multi-viewer with Auckland, Sydney, Tokyo, Athens, Reykjavik, Santiago and more. Choose your layout and watch up to 6 streams at once.",
    url: "/stream",
    keywords: ["multi stream viewer", "new year live stream", "nye 2026 live", "watch multiple streams", "twitch multi viewer", "fireworks live", "global celebration live"],
  });
}

export default function Stream() {
  return <MultiStreamViewer />;
}
