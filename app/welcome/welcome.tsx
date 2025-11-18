import { useState, useEffect } from "react";
import { Globe, Music, Heart, Sparkles } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import { Card, CardContent } from "~/components/ui/card";
import { Link } from "react-router";
import { FlipNumber } from "~/components/ui/flip-number";
import { useConfetti } from "~/hooks/use-confetti";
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
  hero: 0.6,
  subtitle: 0.4,
  description: 0.8,
  footer: 1,
} as const;

const ANIMATION_DURATIONS = {
  fade: 0.8,
  slide: 0.8,
  progressBar: 2,
  hover: 0.6,
} as const;

// ============================================================================
// TYPES
// ============================================================================

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownItem {
  value: number;
  label: string;
}

// ============================================================================
// UTILITIES
// ============================================================================

function getDaysInYear(year: number): number {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;
}

function getCurrentYear(): number {
  return new Date().getFullYear();
}

function getNextYear(): number {
  return getCurrentYear() + 1;
}

function createCountdownItems(timeLeft: TimeLeft): CountdownItem[] {
  return [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Minutes" },
    { value: timeLeft.seconds, label: "Seconds" },
  ];
}

export function Welcome() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [yearProgress, setYearProgress] = useState<number>(0);
  const [hasFireConfetti, setHasFireConfetti] = useState(false);

  const { fireConfettiRealistic, fireConfettiExplosion } = useConfetti();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = getCurrentYear();
      const nextYear = getNextYear();
      const newYear = new Date(nextYear, 0, 1);
      const difference = newYear.getTime() - now.getTime();

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });

      // Calculate year progress with high precision
      const startOfYear = new Date(currentYear, 0, 1);
      const endOfYear = new Date(nextYear, 0, 1);
      const totalYear = endOfYear.getTime() - startOfYear.getTime();
      const elapsed = now.getTime() - startOfYear.getTime();
      const newProgress = (elapsed / totalYear) * 100;
      setYearProgress(newProgress);

      // Fire confetti when countdown reaches 10 seconds or less
      if (!hasFireConfetti && difference <= 10000 && difference > 0) {
        fireConfettiExplosion();
        setHasFireConfetti(true);
      }

      // Fire confetti when it's exactly midnight (Happy New Year!)
      if (difference <= 0 && difference > -1000) {
        fireConfettiRealistic();
        setTimeout(() => fireConfettiExplosion(), 1000);
        setTimeout(() => fireConfettiRealistic(), 2000);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [hasFireConfetti, fireConfettiExplosion, fireConfettiRealistic]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white relative overflow-hidden">
      {/* Gradient Mesh Background - 2026 Theme */}
      <div className="fixed inset-0 gradient-mesh-orange opacity-30 dark:opacity-20 pointer-events-none" />
      <div className="fixed inset-0 bg-white/60 dark:bg-slate-950/80 pointer-events-none backdrop-blur-3xl" />

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 py-12 relative z-10"
      >
        {/* Hero Section */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-12 md:mb-16 mt-8 md:mt-12 px-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <motion.div
                whileHover={{ rotate: 180, scale: 1.1 }}
                transition={{ duration: ANIMATION_DURATIONS.hover }}
                className="p-2 bg-primary/10 dark:bg-primary/20 rounded-full glow-orange"
              >
                <Music size={20} className="text-primary sm:w-6 sm:h-6" />
              </motion.div>
            </div>
            <p
              className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-2 font-medium"
              style={{ fontFamily: FONTS.sans }}
            >
              In tribute to
            </p>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-slate-900 dark:text-white px-4"
              style={{ fontFamily: FONTS.serif }}
            >
              Tommy Rey
            </h1>
            <motion.p
              className="text-base sm:text-lg md:text-xl text-primary dark:text-accent max-w-2xl mx-auto leading-relaxed font-medium italic px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: ANIMATION_DELAYS.subtitle,
                duration: ANIMATION_DURATIONS.fade,
              }}
              style={{ fontFamily: FONTS.serif }}
            >
              "El Galeón Español"
            </motion.p>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light mb-4 text-slate-700 dark:text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: ANIMATION_DELAYS.hero,
              duration: ANIMATION_DURATIONS.fade,
            }}
            style={{ fontFamily: FONTS.sans }}
          >
            #{getNextYear()}
            <span className="text-gradient-orange font-medium glow-orange">
              Live
            </span>
          </motion.h2>

          {/* <motion.p
            className="text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            style={{ fontFamily: FONTS.sans }}
          >
            Celebrating Chilean New Year traditions
          </motion.p> */}
        </motion.div>

        {/* Year Progress Bar */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto mb-12 md:mb-16 px-4"
        >
          <Card className="glass-orange-vivid shadow-2xl glow-orange">
            <CardContent className="p-4 sm:p-6 md:p-8">
              <div className="text-center mb-6 md:mb-8">
                <h3
                  className="text-xl sm:text-2xl font-medium text-slate-900 dark:text-white mb-2"
                  style={{ fontFamily: FONTS.serif }}
                >
                  Year Progress
                </h3>
                <p
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-400"
                  style={{ fontFamily: FONTS.sans }}
                >
                  Journey through {getCurrentYear()}
                </p>
              </div>

              <div className="flex justify-between items-center mb-4 md:mb-6 gap-2">
                <span
                  className="text-sm sm:text-base md:text-lg font-medium text-slate-700 dark:text-slate-300"
                  style={{ fontFamily: FONTS.sans }}
                >
                  {getCurrentYear()}
                </span>
                <div className="text-center flex-1">
                  <div
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary dark:text-accent tabular-nums mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={yearProgress}
                      format={{
                        minimumFractionDigits: 5,
                        maximumFractionDigits: 5,
                      }}
                    />
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl">
                      %
                    </span>
                  </div>
                </div>
                <span
                  className="text-sm sm:text-base md:text-lg font-medium text-slate-700 dark:text-slate-300"
                  style={{ fontFamily: FONTS.sans }}
                >
                  {getNextYear()}
                </span>
              </div>

              <div className="relative mb-6">
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full gradient-orange-glow rounded-full relative glow-orange"
                    initial={{ width: "0%" }}
                    animate={{ width: `${yearProgress}%` }}
                    transition={{
                      duration: ANIMATION_DURATIONS.progressBar,
                      ease: "easeOut",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                  </motion.div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 text-center">
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2 sm:p-3 md:p-4 backdrop-blur-sm">
                  <div
                    className="text-lg sm:text-xl md:text-2xl font-semibold text-primary dark:text-accent mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={Math.floor(
                        (yearProgress / 100) * getDaysInYear(getCurrentYear())
                      )}
                    />
                  </div>
                  <div
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Days Passed
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2 sm:p-3 md:p-4 backdrop-blur-sm">
                  <div
                    className="text-lg sm:text-xl md:text-2xl font-semibold text-primary dark:text-accent mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={
                        getDaysInYear(getCurrentYear()) -
                        Math.floor(
                          (yearProgress / 100) * getDaysInYear(getCurrentYear())
                        )
                      }
                    />
                  </div>
                  <div
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Days Remaining
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-2 sm:p-3 md:p-4 backdrop-blur-sm">
                  <div
                    className="text-lg sm:text-xl md:text-2xl font-semibold text-primary dark:text-accent mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={Math.floor((yearProgress / 100) * 8760)}
                    />
                  </div>
                  <div
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Hours Passed
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Countdown Clock - Flip Style */}
        <motion.div
          variants={itemVariants}
          className="max-w-5xl mx-auto mb-12 md:mb-16 px-4"
        >
          <div className="mb-8 md:mb-12 text-center">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl text-slate-900 dark:text-white mb-3 md:mb-4 font-medium"
              style={{ fontFamily: FONTS.serif }}
            >
              Countdown to New Year
            </h2>
            <p
              className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400"
              style={{ fontFamily: FONTS.sans }}
            >
              Until the celebration begins
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {createCountdownItems(timeLeft).map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.5, duration: 0.6 }}
              >
                <div className="text-center">
                  {/* Digital Display with Separator Dots */}
                  <div className="flex items-center justify-center gap-1 mb-3 md:mb-4">
                    <FlipNumber value={item.value} />
                  </div>
                  {/* Label */}
                  <div
                    className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    {item.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: ANIMATION_DELAYS.footer }}
        className="border-t border-slate-200 dark:border-slate-800 mt-20"
      >
        <div className="container mx-auto px-4 py-12 text-center">
          <div className="mb-6">
            <Link to="/tribute">
              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                className="inline-block"
              >
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Music size={24} className="text-primary dark:text-accent" />
                  <p
                    className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-accent transition-colors"
                    style={{ fontFamily: FONTS.serif }}
                  >
                    In Memory of Tommy Rey
                  </p>
                </div>
                <p
                  className="text-slate-600 dark:text-slate-400 italic hover:text-primary/80 dark:hover:text-accent/80 transition-colors"
                  style={{ fontFamily: FONTS.sans }}
                >
                  "El Galeón Español" - A timeless Chilean New Year tradition
                </p>
                <p
                  className="text-sm text-primary dark:text-accent mt-2 font-medium"
                  style={{ fontFamily: FONTS.sans }}
                >
                  Learn more about this tradition →
                </p>
              </motion.div>
            </Link>
          </div>

          <div className="flex flex-col items-center gap-6">
            <ShareButtons
              title={`Countdown to ${getNextYear()} - Only ${
                timeLeft.days
              } days left!`}
              description={`Join me in celebrating New Year's Eve ${getNextYear()}! Watch the live countdown at Nye.Today`}
              hashtags={["2026Live", "NewYear", "Countdown"]}
              iconSize={48}
            />

            <div className="text-slate-500 dark:text-slate-500">
              <p
                className="mb-2 font-medium"
                style={{ fontFamily: FONTS.sans }}
              >
                Nye.Today - New Year's Eve {getNextYear()}
              </p>
              <p className="text-sm" style={{ fontFamily: FONTS.sans }}>
                © {getCurrentYear()} All rights reserved
              </p>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
