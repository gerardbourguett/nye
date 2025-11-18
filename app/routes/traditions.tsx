import type { Route } from "./+types/traditions";
import TraditionsComponent from "~/components/traditions-component";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "New Year Traditions Around the World",
    description: "Discover fascinating New Year traditions from 16+ countries across all continents. From Spain's 12 grapes to Japan's 108 bell rings, explore how the world celebrates.",
    url: "/traditions",
    keywords: ["new year traditions", "world celebrations", "cultural traditions", "nye customs", "global new year", "international celebrations"],
  });
}

export default function TraditionsPage() {
  return <TraditionsComponent />;
}
