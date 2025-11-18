import type { Route } from "./+types/gallery";
import GalleryComponent from "~/components/gallery-component";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Historic Celebrations Gallery",
    description: "Explore the most spectacular New Year's Eve celebrations from history. From Sydney's Millennium to Times Square, discover iconic moments from around the world.",
    url: "/gallery",
    keywords: ["new year history", "historic celebrations", "nye gallery", "millennium celebrations", "fireworks history", "famous new year events"],
  });
}

export default function GalleryPage() {
  return <GalleryComponent />;
}
