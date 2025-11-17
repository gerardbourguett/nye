import { useState, useEffect } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import { Users, Globe2, Clock, TrendingUp, Sparkles } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";
import {
  WORLD_POPULATION,
  getPopulationPastMidnight,
  getPopulationCelebrating,
  getTimezonesPastMidnight,
  formatPopulation,
  getPopulationPercentage,
} from "~/lib/population-data";
import { ShareButtons } from "~/components/share-buttons";

const FONTS = {
  serif: "Playfair Display, serif",
  sans: "Inter, sans-serif",
  mono: "JetBrains Mono, monospace",
} as const;

interface Stats {
  populationCelebrated: number;
  populationCelebrating: number;
  timezonesCelebrated: number;
  percentageCelebrated: number;
  percentageCelebrating: number;
}

export default function DashboardStats() {
  const [stats, setStats] = useState<Stats>({
    populationCelebrated: 0,
    populationCelebrating: 0,
    timezonesCelebrated: 0,
    percentageCelebrated: 0,
    percentageCelebrating: 0,
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const updateStats = () => {
      const now = new Date();
      setCurrentTime(now);

      const celebrated = getPopulationPastMidnight(now, 2026);
      const celebrating = getPopulationCelebrating(now);
      const timezones = getTimezonesPastMidnight(now);

      setStats({
        populationCelebrated: celebrated,
        populationCelebrating: celebrating,
        timezonesCelebrated: timezones,
        percentageCelebrated: getPopulationPercentage(celebrated),
        percentageCelebrating: getPopulationPercentage(celebrating),
      });
    };

    updateStats();
    const interval = setInterval(updateStats, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 mb-6 shadow-lg"
          >
            <Sparkles className="w-10 h-10 text-white" />
          </motion.div>

          <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-slate-900 dark:text-white mb-4"
            style={{ fontFamily: FONTS.serif }}
          >
            Global Statistics
          </h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-32 h-1 bg-gradient-to-r from-sky-400 to-blue-600 mx-auto mb-6 rounded-full"
          />

          <p
            className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
            style={{ fontFamily: FONTS.sans }}
          >
            Real-time statistics showing the New Year celebration wave across the planet
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-sm text-slate-500 dark:text-slate-500"
            style={{ fontFamily: FONTS.mono }}
          >
            {currentTime.toUTCString()}
          </motion.div>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Population Celebrated */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-blue-200 dark:border-blue-900 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/30 dark:to-slate-900 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 dark:bg-blue-500/20">
                    <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3
                    className="text-lg font-semibold text-slate-700 dark:text-slate-300"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Already Celebrated
                  </h3>
                </div>

                <div
                  className="text-4xl sm:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2 tabular-nums"
                  style={{ fontFamily: FONTS.mono }}
                >
                  <NumberFlow
                    value={stats.populationCelebrated}
                    format={{ notation: "compact", compactDisplay: "short" }}
                  />
                </div>

                <div className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {formatPopulation(stats.populationCelebrated)} people
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.percentageCelebrated}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>

                <div
                  className="text-right text-xs text-slate-500 dark:text-slate-500 mt-1 tabular-nums"
                  style={{ fontFamily: FONTS.mono }}
                >
                  <NumberFlow
                    value={stats.percentageCelebrated}
                    format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                  />
                  % of world
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Currently Celebrating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-amber-200 dark:border-amber-900 bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/30 dark:to-slate-900 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 relative">
                    <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                    <motion.div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>
                  <h3
                    className="text-lg font-semibold text-slate-700 dark:text-slate-300"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Celebrating Now
                  </h3>
                </div>

                <div
                  className="text-4xl sm:text-5xl font-bold text-amber-600 dark:text-amber-400 mb-2 tabular-nums"
                  style={{ fontFamily: FONTS.mono }}
                >
                  <NumberFlow
                    value={stats.populationCelebrating}
                    format={{ notation: "compact", compactDisplay: "short" }}
                  />
                </div>

                <div className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {formatPopulation(stats.populationCelebrating)} people
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.percentageCelebrating}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>

                <div
                  className="text-right text-xs text-slate-500 dark:text-slate-500 mt-1 tabular-nums"
                  style={{ fontFamily: FONTS.mono }}
                >
                  <NumberFlow
                    value={stats.percentageCelebrating}
                    format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                  />
                  % of world
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Timezones Count */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-sky-200 dark:border-sky-900 bg-gradient-to-br from-sky-50 to-white dark:from-sky-950/30 dark:to-slate-900 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardContent className="pt-6 pb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-sky-500/10 dark:bg-sky-500/20">
                    <Globe2 className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                  </div>
                  <h3
                    className="text-lg font-semibold text-slate-700 dark:text-slate-300"
                    style={{ fontFamily: FONTS.sans }}
                  >
                    Timezones In 2026
                  </h3>
                </div>

                <div
                  className="text-4xl sm:text-5xl font-bold text-sky-600 dark:text-sky-400 mb-2 tabular-nums"
                  style={{ fontFamily: FONTS.mono }}
                >
                  <NumberFlow value={stats.timezonesCelebrated} />
                </div>

                <div className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  out of 38 total timezones
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-sky-500 to-sky-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${(stats.timezonesCelebrated / 38) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>

                <div
                  className="text-right text-xs text-slate-500 dark:text-slate-500 mt-1 tabular-nums"
                  style={{ fontFamily: FONTS.mono }}
                >
                  <NumberFlow
                    value={(stats.timezonesCelebrated / 38) * 100}
                    format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                  />
                  % complete
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* World Population Reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Card className="border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm mb-12">
            <CardContent className="pt-6 pb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-slate-500" />
                    <p
                      className="text-sm font-medium text-slate-600 dark:text-slate-400"
                      style={{ fontFamily: FONTS.sans }}
                    >
                      World Population
                    </p>
                  </div>
                  <p
                    className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    {formatPopulation(WORLD_POPULATION)}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-slate-500" />
                    <p
                      className="text-sm font-medium text-slate-600 dark:text-slate-400"
                      style={{ fontFamily: FONTS.sans }}
                    >
                      Waiting to Celebrate
                    </p>
                  </div>
                  <p
                    className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow
                      value={WORLD_POPULATION - stats.populationCelebrated}
                      format={{ notation: "compact", compactDisplay: "short" }}
                    />
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Globe2 className="w-5 h-5 text-slate-500" />
                    <p
                      className="text-sm font-medium text-slate-600 dark:text-slate-400"
                      style={{ fontFamily: FONTS.sans }}
                    >
                      Coverage
                    </p>
                  </div>
                  <p
                    className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: FONTS.mono }}
                  >
                    <NumberFlow value={38} /> zones
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-center mb-12"
        >
          <Card className="border border-sky-200 dark:border-sky-900/50 bg-gradient-to-r from-sky-50 to-blue-50 dark:from-sky-950/20 dark:to-blue-950/20">
            <CardContent className="pt-8 pb-8">
              <h2
                className="text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-4"
                style={{ fontFamily: FONTS.serif }}
              >
                How It Works
              </h2>
              <p
                className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed"
                style={{ fontFamily: FONTS.sans }}
              >
                These statistics are calculated in real-time based on population estimates for each UTC timezone offset.
                As midnight passes in each timezone, the celebration "wave" moves westward around the globe.
                The calculations update every second to show you exactly how many people have already rung in the new year,
                how many are celebrating right now (within 30 minutes of midnight), and how the New Year spreads across our planet.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Share Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="flex justify-center"
        >
          <ShareButtons
            title={`${formatPopulation(stats.populationCelebrated)} people have already celebrated 2026!`}
            description="Watch the New Year celebration wave travel across the world in real-time with live global statistics. See how many people are celebrating right now!"
            hashtags={["2026Live", "NewYear", "GlobalStats", "NewYearWave"]}
            iconSize={48}
          />
        </motion.div>
      </div>
    </div>
  );
}
