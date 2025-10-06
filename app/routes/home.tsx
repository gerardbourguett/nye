// oxlint-disable no-empty-pattern
import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "#2026Live" },
    { name: "description", content: "Welcome to Nye.Today!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
