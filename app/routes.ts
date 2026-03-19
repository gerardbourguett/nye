import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [
    index("routes/home.tsx"),
    route("road-to-2027", "routes/road-to-2027.tsx"),
  ]),
] satisfies RouteConfig;
