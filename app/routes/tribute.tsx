// oxlint-disable no-empty-pattern
import type { Route } from "./+types/tribute";
import { useState } from "react";
import { motion } from "motion/react";
import { Music, Heart, Calendar, Disc3, ArrowLeft, Play, Pause } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";
import { Link } from "react-router";

// ============================================================================
// CONSTANTS
// ============================================================================

const FONTS = {
  serif: "Playfair Display, serif",
  sans: "Inter, sans-serif",
  mono: "JetBrains Mono, monospace",
} as const;

const ANIMATION_DELAYS = {
  hero: 0.2,
  subtitle: 0.4,
  content: 0.6,
  cards: 0.8,
} as const;

// ============================================================================
// METADATA
// ============================================================================

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tribute to Tommy Rey - El Galeón Español | Nye.Today" },
    {
      name: "description",
      content: "A tribute to Tommy Rey and his iconic song 'El Galeón Español', a timeless Chilean New Year tradition.",
    },
  ];
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function Tribute() {
  const [isPlaying, setIsPlaying] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-2xl font-semibold text-sky-500"
          >
            Nye.Today
          </motion.div>
          <div className="flex gap-6 text-sm font-medium">
            <Link to="/">
              <motion.div
                whileHover={{ y: -1 }}
                className="hover:text-sky-500 transition-colors flex items-center gap-1"
              >
                <ArrowLeft size={16} />
                Back to Countdown
              </motion.div>
            </Link>
          </div>
        </div>
      </motion.nav>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 py-12"
      >
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="text-center mb-20 mt-12">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="p-4 bg-gradient-to-br from-sky-100 to-sky-200 dark:from-sky-900/30 dark:to-sky-800/30 rounded-full"
              >
                <Disc3 size={48} className="text-sky-600 dark:text-sky-400" />
              </motion.div>
            </div>

            <p
              className="text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4 font-semibold"
              style={{ fontFamily: FONTS.sans }}
            >
              In Loving Memory
            </p>

            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-slate-900 dark:text-white bg-gradient-to-r from-slate-900 via-sky-800 to-slate-900 dark:from-white dark:via-sky-200 dark:to-white bg-clip-text text-transparent"
              style={{ fontFamily: FONTS.serif }}
            >
              Tommy Rey
            </h1>

            <motion.p
              className="text-2xl md:text-3xl text-sky-600 dark:text-sky-400 max-w-3xl mx-auto leading-relaxed font-medium italic mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: ANIMATION_DELAYS.subtitle, duration: 0.8 }}
              style={{ fontFamily: FONTS.serif }}
            >
              "El Galeón Español"
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: ANIMATION_DELAYS.content }}
              className="flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400"
            >
              <Calendar size={18} />
              <p style={{ fontFamily: FONTS.sans }} className="text-lg">
                A Chilean New Year Tradition Since 1971
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Audio Player Section */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-20">
          <Card className="border-2 border-sky-200 dark:border-sky-800 shadow-2xl bg-gradient-to-br from-white to-sky-50 dark:from-slate-900 dark:to-slate-800">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <Music size={32} className="text-sky-600 dark:text-sky-400 mx-auto mb-4" />
                <h3
                  className="text-3xl font-bold text-slate-900 dark:text-white mb-3"
                  style={{ fontFamily: FONTS.serif }}
                >
                  El Galeón Español
                </h3>
                <p
                  className="text-slate-600 dark:text-slate-400 text-lg"
                  style={{ fontFamily: FONTS.sans }}
                >
                  The soundtrack of Chilean New Year's Eve celebrations
                </p>
              </div>

              {/* Placeholder for Audio Player */}
              <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
                <div className="flex flex-col items-center gap-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 flex items-center justify-center shadow-lg transition-all"
                  >
                    {isPlaying ? (
                      <Pause size={32} className="text-white ml-0" />
                    ) : (
                      <Play size={32} className="text-white ml-1" />
                    )}
                  </motion.button>

                  <p
                    className="text-sm text-slate-500 dark:text-slate-400 italic"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Audio player coming soon • Add your Spotify/YouTube embed here
                  </p>

                  {/* Waveform placeholder */}
                  <div className="w-full h-24 flex items-end justify-center gap-1">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-sky-400 dark:bg-sky-500 rounded-full"
                        initial={{ height: "20%" }}
                        animate={{
                          height: isPlaying ? `${Math.random() * 80 + 20}%` : "20%",
                        }}
                        transition={{
                          duration: 0.3,
                          repeat: isPlaying ? Infinity : 0,
                          repeatType: "reverse",
                          delay: i * 0.02,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Story Grid */}
        <motion.div
          variants={itemVariants}
          className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20"
        >
          {/* About Tommy Rey */}
          <Card className="border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900 hover:shadow-2xl transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-lg">
                  <Heart size={24} className="text-sky-600 dark:text-sky-400" />
                </div>
                <h3
                  className="text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: FONTS.serif }}
                >
                  The Artist
                </h3>
              </div>
              <div
                className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed"
                style={{ fontFamily: FONTS.sans }}
              >
                <p>
                  Tommy Rey was a beloved Chilean musician whose voice became
                  synonymous with New Year's Eve celebrations across Chile and
                  Latin America.
                </p>
                <p>
                  His recording of "El Galeón Español" in 1971 transformed a
                  traditional Spanish song into an eternal anthem that brings
                  families together every December 31st.
                </p>
                <p className="italic text-sky-700 dark:text-sky-400">
                  For generations, no Chilean New Year is complete without the
                  iconic sounds of this timeless classic.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* The Tradition */}
          <Card className="border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900 hover:shadow-2xl transition-shadow">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-lg">
                  <Music size={24} className="text-sky-600 dark:text-sky-400" />
                </div>
                <h3
                  className="text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: FONTS.serif }}
                >
                  The Tradition
                </h3>
              </div>
              <div
                className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed"
                style={{ fontFamily: FONTS.sans }}
              >
                <p>
                  Every New Year's Eve, as midnight approaches, Chilean families
                  gather around their tables, glasses raised, waiting for the
                  clock to strike twelve.
                </p>
                <p>
                  "El Galeón Español" plays in the background, its festive
                  melody weaving through laughter, hugs, and the excitement of a
                  new beginning.
                </p>
                <p className="italic text-sky-700 dark:text-sky-400">
                  It's more than a song—it's the sound of hope, family, and
                  celebration that echoes through generations.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <Card className="border-none shadow-2xl bg-gradient-to-br from-sky-50 to-white dark:from-slate-800 dark:to-slate-900">
            <CardContent className="p-12">
              <blockquote
                className="text-2xl md:text-3xl font-medium italic text-slate-700 dark:text-slate-300 mb-6 leading-relaxed"
                style={{ fontFamily: FONTS.serif }}
              >
                "This song isn't just music—it's the heartbeat of our New Year,
                the thread that connects us to our roots, and the joy that
                welcomes each new beginning."
              </blockquote>
              <p
                className="text-slate-500 dark:text-slate-400"
                style={{ fontFamily: FONTS.sans }}
              >
                — A Chilean Tradition
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center max-w-2xl mx-auto"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white rounded-xl font-semibold text-lg shadow-lg transition-all"
              style={{ fontFamily: FONTS.sans }}
            >
              Back to New Year Countdown
            </motion.button>
          </Link>
          <p
            className="mt-6 text-slate-500 dark:text-slate-400 text-sm"
            style={{ fontFamily: FONTS.sans }}
          >
            Continue the tradition • Celebrate with Tommy Rey
          </p>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="border-t border-slate-200 dark:border-slate-800 mt-20"
      >
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="mb-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Disc3 size={24} className="text-sky-500" />
              <p
                className="text-lg font-medium text-slate-700 dark:text-slate-300"
                style={{ fontFamily: FONTS.serif }}
              >
                In Memory of Tommy Rey
              </p>
            </div>
            <p
              className="text-slate-600 dark:text-slate-400 italic"
              style={{ fontFamily: FONTS.sans }}
            >
              "El Galeón Español" - Forever in our hearts
            </p>
          </div>

          <div className="text-slate-500 dark:text-slate-500">
            <p
              className="mb-2 font-medium"
              style={{ fontFamily: FONTS.sans }}
            >
              Nye.Today - Honoring Traditions
            </p>
            <p className="text-sm" style={{ fontFamily: FONTS.sans }}>
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
