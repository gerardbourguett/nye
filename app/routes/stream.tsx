import type { Route } from "./+types/stream";
import StreamComponent from "~/components/stream-component";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Live Stream - New Year 2026 | Nye.Today" },
    { name: "description", content: "Watch the New Year 2026 celebration live stream from around the world." },
  ];
}

export default function Stream() {
  return <StreamComponent />;
}
