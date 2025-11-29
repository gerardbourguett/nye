import { motion } from "motion/react";
import { ClientOnlyGlobe3D } from "~/components/client-only-globe";
import type { Route } from "./+types/globe";
import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "3D Globe - New Year 2026",
    description: "Watch the New Year 2026 wave travel around the world in real-time on an interactive 3D globe. Explore major cities and their celebration status with stunning WebGL visualization.",
    url: "/globe",
    keywords: ["3d globe", "interactive globe", "webgl globe", "world visualization", "3d earth map"],
  });
}

export default function GlobePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="gradient-mesh-orange fixed inset-0 opacity-30 pointer-events-none" />

      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-gradient-orange">
            🌍 3D Globe
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Experience the New Year wave as it travels across the planet in stunning 3D
          </p>
        </motion.div>

        {/* Globe Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass-orange rounded-2xl shadow-2xl glow-orange overflow-hidden">
            <div className="w-full h-[70vh] min-h-[500px]">
              <ClientOnlyGlobe3D />
            </div>
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-slate-600 dark:text-slate-400">
            💡 <strong>Tip:</strong> Click and drag to rotate • Scroll to zoom • Hover over cities for details
          </p>
        </motion.div>
      </div>
    </div>
  );
}
