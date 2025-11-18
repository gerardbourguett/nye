// oxlint-disable no-empty-pattern
import type { Route } from "./+types/tribute";
import { motion } from "motion/react";
import { Music, Heart, Calendar, Disc3 } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";
import { Link } from "react-router";
import { ShareButtons } from "~/components/share-buttons";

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

import { generateSEO } from "~/lib/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEO({
    title: "Tribute to Tommy Rey",
    description: "A tribute to Tommy Rey and his iconic song 'El Galeón Español', a timeless Chilean New Year tradition celebrated every December 31st.",
    url: "/tribute",
    keywords: ["tommy rey", "el galeon español", "chile new year", "chilean tradition", "año nuevo chileno"],
    type: "article",
  });
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function Tribute() {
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
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Gradient Mesh Background - 2026 Theme */}
      <div className="fixed inset-0 gradient-mesh-orange opacity-25 dark:opacity-15 pointer-events-none" />
      <div className="fixed inset-0 bg-white/70 dark:bg-slate-950/85 pointer-events-none backdrop-blur-3xl" />

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 py-8 sm:py-12 relative z-10"
      >
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="text-center mb-12 sm:mb-16 md:mb-20 mt-8 sm:mt-12">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 sm:mb-8"
          >
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="p-3 sm:p-4 gradient-orange-warm rounded-full glow-orange"
              >
                <Disc3 size={36} className="text-primary dark:text-accent sm:w-12 sm:h-12" />
              </motion.div>
            </div>

            <p
              className="text-xs sm:text-sm uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3 sm:mb-4 font-semibold"
              style={{ fontFamily: FONTS.sans }}
            >
              In Loving Memory
            </p>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 text-gradient-orange px-4"
              style={{ fontFamily: FONTS.serif }}
            >
              Tommy Rey
            </h1>

            <motion.p
              className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-3 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: ANIMATION_DELAYS.subtitle, duration: 0.8 }}
              style={{ fontFamily: FONTS.sans }}
            >
              Patricio Fernando Zúñiga Jorquera
            </motion.p>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-primary dark:text-accent max-w-3xl mx-auto leading-relaxed font-medium italic mb-4 sm:mb-6 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: ANIMATION_DELAYS.subtitle + 0.2, duration: 0.8 }}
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
              <p style={{ fontFamily: FONTS.sans }} className="text-sm sm:text-base">
                13 de julio de 1944 — 26 de marzo de 2025
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Audio Player Section */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-12 sm:mb-16 md:mb-20">
          <Card className="glass-orange-vivid shadow-2xl glow-orange-strong">
            <CardContent className="p-4 sm:p-6 md:p-8 lg:p-12">
              <div className="text-center mb-6 sm:mb-8">
                <Music
                  size={28}
                  className="text-primary dark:text-accent mx-auto mb-3 sm:mb-4 sm:w-8 sm:h-8"
                />
                <h3
                  className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3"
                  style={{ fontFamily: FONTS.serif }}
                >
                  El Galeón Español
                </h3>
                <p
                  className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400"
                  style={{ fontFamily: FONTS.sans }}
                >
                  The soundtrack of Chilean New Year's Eve celebrations
                </p>
              </div>

              {/* YouTube Video Embed */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/PVG_rv3BUgg"
                  title="Tommy Rey - El Galeón Español"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Story Grid */}
        <motion.div
          variants={itemVariants}
          className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          {/* About Tommy Rey */}
          <Card className="glass-orange shadow-xl hover:glow-orange-strong hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-4 sm:p-6 md:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-primary/10 dark:bg-primary/20 rounded-lg">
                  <Heart size={20} className="text-primary dark:text-accent sm:w-6 sm:h-6" />
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: FONTS.serif }}
                >
                  The Artist
                </h3>
              </div>
              <div
                className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                style={{ fontFamily: FONTS.sans }}
              >
                <p>
                  <strong>Patricio Fernando Zúñiga Jorquera</strong>, conocido artísticamente como
                  <strong> Tommy Rey</strong> (San Miguel, 13 de julio de 1944 - Viña del Mar, 26 de marzo de 2025),
                  fue un cantante, músico, animador y compositor chileno cuya voz cálida y personalidad
                  carismática lo convirtieron en una figura querida en toda Latinoamérica.
                </p>
                <p>
                  Durante 43 años fue el vocalista y líder de <strong>La Gran Sonora de Todos</strong>,
                  interpretando éxitos bailables como "Los domingos", "Agua que no has de beber",
                  "Un año más", "Daniela", "El pipiripau", "La parabólica" y muchos otros que se
                  convirtieron en himnos de la música popular chilena.
                </p>
                <p className="italic text-primary dark:text-accent font-medium">
                  Por su trayectoria y legado, Tommy Rey es considerado uno de los más importantes
                  exponentes de la cumbia chilena, dejando un legado imborrable en la música
                  latinoamericana.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* The Tradition */}
          <Card className="glass-orange shadow-xl hover:glow-orange-strong hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-4 sm:p-6 md:p-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-2 sm:p-3 bg-primary/10 dark:bg-primary/20 rounded-lg">
                  <Music size={20} className="text-primary dark:text-accent sm:w-6 sm:h-6" />
                </div>
                <h3
                  className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: FONTS.serif }}
                >
                  His Legacy
                </h3>
              </div>
              <div
                className="space-y-3 sm:space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                style={{ fontFamily: FONTS.sans }}
              >
                <p>
                  "El Galeón Español" se convirtió en su interpretación más emblemática y en la
                  banda sonora oficial de las celebraciones de Año Nuevo en Chile. Cada 31 de diciembre,
                  su voz resuena en millones de hogares cuando las familias se reúnen para despedir
                  el año y dar la bienvenida al nuevo.
                </p>
                <p>
                  A lo largo de su carrera, Tommy Rey no solo fue un intérprete excepcional, sino
                  también un animador que llevó alegría a generaciones enteras. Su habilidad para
                  conectar con el público y su entrega en cada presentación lo convirtieron en un
                  ícono de la música popular chilena.
                </p>
                <p className="italic text-primary dark:text-accent font-medium">
                  Su partida en marzo de 2025 marca el fin de una era, pero su legado musical
                  permanecerá por siempre. Tommy Rey nos dio más que música—nos dio tradición,
                  alegría y recuerdos que trascienden generaciones.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto text-center mb-12 sm:mb-16 md:mb-20"
        >
          <Card className="glass-orange-vivid shadow-2xl glow-orange">
            <CardContent className="p-6 sm:p-8 md:p-12">
              <blockquote
                className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium italic text-slate-700 dark:text-slate-300 mb-4 sm:mb-6 leading-relaxed"
                style={{ fontFamily: FONTS.serif }}
              >
                "Tommy Rey's voice is the sound of home, of family gathered around the table,
                of memories shared and new dreams welcomed. His music isn't just heard—it's felt
                in every embrace, every toast, every wish for a better tomorrow."
              </blockquote>
              <p
                className="text-slate-500 dark:text-slate-400"
                style={{ fontFamily: FONTS.sans }}
              >
                — In loving memory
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
              className="px-8 py-4 gradient-orange-glow hover:glow-orange-strong text-white rounded-xl font-semibold text-lg shadow-lg transition-all"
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
              <Disc3 size={24} className="text-primary dark:text-accent" />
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

          <div className="flex flex-col items-center gap-6">
            <ShareButtons
              title="Tribute to Tommy Rey - El Galeón Español"
              description="Remember Tommy Rey and the iconic Chilean New Year tradition of 'El Galeón Español' - a timeless celebration song that brings families together every December 31st."
              hashtags={["TommyRey", "ElGaleonEspanol", "ChileanTradition", "NewYear"]}
              iconSize={48}
            />

            <div className="text-slate-500 dark:text-slate-500">
              <p className="mb-2 font-medium" style={{ fontFamily: FONTS.sans }}>
                Nye.Today - Honoring Traditions
              </p>
              <p className="text-sm" style={{ fontFamily: FONTS.sans }}>
                © {new Date().getFullYear()} All rights reserved
              </p>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
