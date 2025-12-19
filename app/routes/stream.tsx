import type { Route } from "./+types/stream";
import StreamViewerV2 from "~/components/stream-viewer-v2";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Live Streams - New Year 2026",
    description: "Watch New Year 2026 celebrations live from around the world! Auckland, Sydney, Tokyo, and more.",
    url: "/stream",
    keywords: ["new year live stream", "nye 2026 live", "fireworks live", "global celebration live"],
  });
}

export default function Stream() {
  return <StreamViewerV2 />;
}
