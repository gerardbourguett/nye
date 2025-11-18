import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [
    index("routes/home.tsx"),
    route("tribute", "routes/tribute.tsx"),
    route("roadto2026", "routes/roadto2026.tsx"),
    route("stream", "routes/stream.tsx"),
    route("traditions", "routes/traditions.tsx"),
    route("gallery", "routes/gallery.tsx"),
    route("map", "routes/map.tsx"),
    route("interactive-map", "routes/interactive-map.tsx"),
    route("stats", "routes/stats.tsx"),
    route("globe", "routes/globe.tsx"),
  ]),
] satisfies RouteConfig;
