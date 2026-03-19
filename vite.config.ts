import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Globe.gl + Three.js — 1.8MB monster, only used in /globe route
          if (id.includes("globe.gl") || id.includes("three")) {
            return "vendor-globe";
          }

          // HLS.js — only used in stream players
          if (id.includes("hls.js") || id.includes("hls/")) {
            return "vendor-hls";
          }

          // DASH.js — only used in stream players
          if (id.includes("dashjs") || id.includes("dash.all")) {
            return "vendor-dash";
          }

          // ReactPlayer — only used in stream routes
          if (id.includes("react-player")) {
            return "vendor-react-player";
          }

          // D3 + react-simple-maps + topojson — only used in /map route
          if (
            id.includes("node_modules/d3") ||
            id.includes("node_modules/d3-") ||
            id.includes("react-simple-maps") ||
            id.includes("topojson")
          ) {
            return "vendor-maps";
          }

          // Framer Motion — shared but heavy, worth isolating for cache
          if (id.includes("node_modules/motion") || id.includes("framer-motion")) {
            return "vendor-motion";
          }

          // React core — stable, cache-friendly
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) {
            return "vendor-react";
          }
        },
      },
    },
  },
});
