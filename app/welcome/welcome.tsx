import { useState, useEffect, memo } from "react";
import { motion } from "motion/react";
import { ShareButtons } from "~/components/share-buttons";
import YearArc from "~/components/ui/year-arc";
import CountdownArcs from "~/components/ui/countdown-arcs";

// ── Animation variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { y: 16, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const ANIMATION_DELAYS = { hero: 0.4, footer: 0.9 } as const;
const ANIMATION_DURATIONS = { fade: 0.7 } as const;

const SHARE_HASHTAGS: string[] = ["2027Live", "NewYear", "Countdown"];

// ── Static constants ──────────────────────────────────────────────────────────

const CURRENT_YEAR = new Date().getFullYear();
const NEXT_YEAR = CURRENT_YEAR + 1;
const DAYS_IN_YEAR =
  (CURRENT_YEAR % 4 === 0 && CURRENT_YEAR % 100 !== 0) ||
  CURRENT_YEAR % 400 === 0
    ? 366
    : 365;

const TARGET_DATE = new Date(NEXT_YEAR, 0, 1, 0, 0, 0).getTime();

// ── useYearProgress — every 60s ───────────────────────────────────────────────

function useYearProgress(): number {
  const [yearProgress, setYearProgress] = useState<number>(() => {
    const now = Date.now();
    const start = new Date(CURRENT_YEAR, 0, 1).getTime();
    const end = new Date(NEXT_YEAR, 0, 1).getTime();
    return ((now - start) / (end - start)) * 100;
  });

  useEffect(() => {
    const calculate = () => {
      const now = Date.now();
      const start = new Date(CURRENT_YEAR, 0, 1).getTime();
      const end = new Date(NEXT_YEAR, 0, 1).getTime();
      setYearProgress(((now - start) / (end - start)) * 100);
    };
    const timer = setInterval(calculate, 60_000);
    return () => clearInterval(timer);
  }, []);

  return yearProgress;
}

// ── useCountdown — every second ───────────────────────────────────────────────

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcCountdown(): CountdownTime {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor(totalSec / 3600) % 24,
    minutes: Math.floor(totalSec / 60) % 60,
    seconds: totalSec % 60,
  };
}

function useCountdown(): CountdownTime {
  const [time, setTime] = useState<CountdownTime>(calcCountdown);
  useEffect(() => {
    const timer = setInterval(() => setTime(calcCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

// ── Footer strip — compact, no scroll needed ─────────────────────────────────

const FooterStrip = memo(function FooterStrip() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: ANIMATION_DELAYS.footer }}
      className="border-t border-border/40 px-4 py-3 flex items-center justify-between gap-4 flex-shrink-0"
    >
      <p className="text-xs text-muted-foreground font-mono hidden sm:block">
        Nye.Today · New Year's Eve {NEXT_YEAR}
      </p>
      <ShareButtons
        title={`${NEXT_YEAR} is coming!`}
        description={`Join me celebrating New Year's Eve ${NEXT_YEAR}! Watch the live countdown at Nye.Today`}
        hashtags={SHARE_HASHTAGS}
        iconSize={28}
      />
      <p className="text-xs text-muted-foreground font-mono hidden sm:block text-right">
        © {CURRENT_YEAR}
      </p>
    </motion.footer>
  );
});

// ── Welcome ───────────────────────────────────────────────────────────────────

export function Welcome() {
  const yearProgress = useYearProgress();
  const countdown = useCountdown();

  return (
    <div className="h-dvh flex flex-col bg-background text-foreground overflow-hidden relative">
      {/* Background mesh — no compositing layer */}
      <div className="fixed inset-0 -z-10 gradient-mesh-orange opacity-20 dark:opacity-10 pointer-events-none" />

      {/* Main content — fills all available space */}
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 flex flex-col items-center justify-center gap-6 md:gap-8 px-4 py-6 min-h-0"
      >
        {/* Hero */}
        <motion.div variants={itemVariants} className="text-center">
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-slate-700 dark:text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: ANIMATION_DELAYS.hero,
              duration: ANIMATION_DURATIONS.fade,
            }}
          >
            #{NEXT_YEAR}
            <span className="text-gradient-orange font-medium">Live</span>
          </motion.h2>
        </motion.div>

        {/* Year Progress Arc */}
        <motion.div variants={itemVariants} className="flex-shrink-0">
          <YearArc
            progress={yearProgress}
            subtitle={`Journey through ${CURRENT_YEAR}`}
          />
        </motion.div>

        {/* Countdown arcs */}
        <motion.div variants={itemVariants} className="w-full max-w-2xl">
          <CountdownArcs
            days={countdown.days}
            hours={countdown.hours}
            minutes={countdown.minutes}
            seconds={countdown.seconds}
            totalDays={DAYS_IN_YEAR}
          />
        </motion.div>
      </motion.main>

      {/* Footer strip — always visible at bottom */}
      <FooterStrip />
    </div>
  );
}
