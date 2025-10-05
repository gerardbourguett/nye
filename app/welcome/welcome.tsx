import { useState, useEffect } from "react";
import { Globe, Music, Heart } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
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
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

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
            <motion.a
              whileHover={{ y: -1 }}
              href="/"
              className="hover:text-sky-500 transition-colors"
            >
              Home
            </motion.a>
            <Link to="/tribute">
              <motion.div
                whileHover={{ y: -1 }}
                className="hover:text-sky-500 transition-colors flex items-center gap-1"
              >
                <Heart size={16} />
                Tribute
              </motion.div>
            </Link>
            <motion.a
              whileHover={{ y: -1 }}
              href="/world"
              className="hover:text-sky-500 transition-colors flex items-center gap-1"
            >
              <Globe size={16} />
              World
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              href="/stats"
              className="hover:text-sky-500 transition-colors"
            >
              Stats
            </motion.a>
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
        <motion.div variants={itemVariants} className="text-center mb-16 mt-12">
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
                className="p-2 bg-sky-100 dark:bg-sky-900/20 rounded-full"
              >
                <Music size={24} className="text-sky-600" />
              </motion.div>
            </div>
            <p
              className="text-sm text-slate-600 dark:text-slate-400 mb-2 font-medium"
              style={{ fontFamily: FONTS.sans }}
            >
              In tribute to
            </p>
            <h1
              className="text-4xl md:text-5xl font-bold mb-3 text-slate-900 dark:text-white"
              style={{ fontFamily: FONTS.serif }}
            >
              Tommy Rey
            </h1>
            <motion.p
              className="text-lg md:text-xl text-sky-600 dark:text-sky-400 max-w-2xl mx-auto leading-relaxed font-medium italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: ANIMATION_DELAYS.subtitle, duration: ANIMATION_DURATIONS.fade }}
              style={{ fontFamily: FONTS.serif }}
            >
              "El Galeón Español"
            </motion.p>
          </motion.div>

          <motion.h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light mb-4 text-slate-700 dark:text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: ANIMATION_DELAYS.hero, duration: ANIMATION_DURATIONS.fade }}
            style={{ fontFamily: FONTS.sans }}
          >
            #{getNextYear()}<span className="text-sky-500 font-medium">Live</span>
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
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-16">
          <Card className="border border-slate-200 dark:border-slate-800 shadow-xl bg-white dark:bg-slate-900">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3
                  className="text-2xl font-medium text-slate-900 dark:text-white mb-2"
                  style={{ fontFamily: FONTS.serif }}
                >
                  Year Progress
                </h3>
                <p
                  className="text-slate-600 dark:text-slate-400"
                  style={{ fontFamily: FONTS.sans }}
                >
                  Journey through {getCurrentYear()}
                </p>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span
                  className="text-lg font-medium text-slate-700 dark:text-slate-300"
                  style={{ fontFamily: FONTS.sans }}
                >
                  {getCurrentYear()}
                </span>
                <div className="text-center">
                  <div
                    className="text-4xl md:text-5xl font-bold text-sky-500 tabular-nums mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={yearProgress}
                      format={{
                        minimumFractionDigits: 5,
                        maximumFractionDigits: 5,
                      }}
                    />
                    <span className="text-3xl md:text-4xl">%</span>
                  </div>
                </div>
                <span
                  className="text-lg font-medium text-slate-700 dark:text-slate-300"
                  style={{ fontFamily: FONTS.sans }}
                >
                  {getNextYear()}
                </span>
              </div>

              <div className="relative mb-6">
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-sky-400 to-sky-600 rounded-full relative"
                    initial={{ width: "0%" }}
                    animate={{ width: `${yearProgress}%` }}
                    transition={{ duration: ANIMATION_DURATIONS.progressBar, ease: "easeOut" }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                  </motion.div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <div
                    className="text-2xl font-semibold text-sky-600 mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={Math.floor((yearProgress / 100) * getDaysInYear(getCurrentYear()))}
                    />
                  </div>
                  <div
                    className="text-sm text-slate-600 dark:text-slate-400 font-medium"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Days Passed
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <div
                    className="text-2xl font-semibold text-sky-600 mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={getDaysInYear(getCurrentYear()) - Math.floor((yearProgress / 100) * getDaysInYear(getCurrentYear()))}
                    />
                  </div>
                  <div
                    className="text-sm text-slate-600 dark:text-slate-400 font-medium"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Days Remaining
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <div
                    className="text-2xl font-semibold text-sky-600 mb-1"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={Math.floor((yearProgress / 100) * 8760)}
                    />
                  </div>
                  <div
                    className="text-sm text-slate-600 dark:text-slate-400 font-medium"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Hours Passed
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Countdown Clock */}
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto mb-16">
          <div className="mb-12 text-center">
            <h2
              className="text-3xl md:text-4xl text-slate-900 dark:text-white mb-4 font-medium"
              style={{ fontFamily: FONTS.serif }}
            >
              Countdown to New Year
            </h2>
            <p
              className="text-slate-600 dark:text-slate-400 text-lg"
              style={{ fontFamily: FONTS.sans }}
            >
              Until the celebration begins
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {createCountdownItems(timeLeft).map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-600 transition-all duration-300 shadow-lg hover:shadow-xl bg-white dark:bg-slate-900">
                  <CardContent className="pt-8 pb-8 text-center">
                    <div
                      className="text-5xl md:text-6xl font-bold text-sky-500 tabular-nums mb-3"
                      style={{ fontFamily: FONTS.mono }}
                    >
                      <NumberFlow
                        value={item.value}
                        format={{ minimumIntegerDigits: 2 }}
                      />
                    </div>
                    <div
                      className="text-sm md:text-base text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wide"
                      style={{ fontFamily: FONTS.sans }}
                    >
                      {item.label}
                    </div>
                  </CardContent>
                </Card>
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
                  <Music size={24} className="text-sky-500" />
                  <p
                    className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-sky-500 transition-colors"
                    style={{ fontFamily: FONTS.serif }}
                  >
                    In Memory of Tommy Rey
                  </p>
                </div>
                <p
                  className="text-slate-600 dark:text-slate-400 italic hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  style={{ fontFamily: FONTS.sans }}
                >
                  "El Galeón Español" - A timeless Chilean New Year tradition
                </p>
                <p
                  className="text-sm text-sky-500 mt-2 font-medium"
                  style={{ fontFamily: FONTS.sans }}
                >
                  Learn more about this tradition →
                </p>
              </motion.div>
            </Link>
          </div>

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
      </motion.footer>
    </div>
  );
}
