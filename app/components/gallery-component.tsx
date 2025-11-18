import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Card, CardContent } from "~/components/ui/card";
import { HISTORICAL_CELEBRATIONS, getAllCities, type HistoricalCelebration } from "~/lib/historical-celebrations";
import { Calendar, MapPin, Users, Sparkles, ExternalLink } from "lucide-react";

type FilterType = "all" | string;

export default function GalleryComponent() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedCelebration, setSelectedCelebration] = useState<HistoricalCelebration | null>(null);

  const filteredCelebrations = useMemo(() => {
    if (filter === "all") return HISTORICAL_CELEBRATIONS;
    return HISTORICAL_CELEBRATIONS.filter((c) => c.city === filter);
  }, [filter]);

  const cities = ["all", ...getAllCities()];

  // Sort by year descending
  const sortedCelebrations = [...filteredCelebrations].sort((a, b) => b.year - a.year);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="fixed inset-0 gradient-mesh-orange opacity-20 dark:opacity-15 pointer-events-none" />
      <div className="fixed inset-0 bg-white/70 dark:bg-slate-950/85 pointer-events-none backdrop-blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center gap-2 mb-6 sm:mb-8"
          >
            <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-accent" />
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-accent animate-pulse" />
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-slate-900 dark:text-white mb-4 sm:mb-6">
            Historic Celebrations
          </h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-6 sm:mb-8"
          />

          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light">
            Relive the most spectacular New Year's Eve celebrations from around the world
          </p>
        </motion.div>

        {/* City Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 sm:mb-16"
        >
          {cities.map((city) => {
            const count = city === "all"
              ? HISTORICAL_CELEBRATIONS.length
              : HISTORICAL_CELEBRATIONS.filter(c => c.city === city).length;

            return (
              <button
                key={city}
                onClick={() => setFilter(city)}
                className={`
                  px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium
                  transition-all duration-300
                  ${
                    filter === city
                      ? "bg-primary dark:bg-accent text-white dark:text-slate-900 shadow-lg glow-orange scale-105"
                      : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
                  }
                `}
              >
                {city === "all" ? "All Cities" : city}
                <span className="ml-2 text-xs opacity-70">({count})</span>
              </button>
            );
          })}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {sortedCelebrations.map((celebration, index) => (
            <CelebrationCard
              key={celebration.id}
              celebration={celebration}
              index={index}
              onClick={() => setSelectedCelebration(celebration)}
            />
          ))}
        </motion.div>

        {/* Modal for selected celebration */}
        {selectedCelebration && (
          <CelebrationModal
            celebration={selectedCelebration}
            onClose={() => setSelectedCelebration(null)}
          />
        )}

        {/* Fun Fact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-center mt-20 sm:mt-24 md:mt-32"
        >
          <div className="w-12 h-px bg-slate-300 dark:bg-slate-700 mx-auto mb-6" />
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-500 font-light max-w-2xl mx-auto">
            Each celebration tells a story of hope, unity, and the universal desire for a brighter future
          </p>
          <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary dark:text-accent mx-auto mt-6 opacity-50" />
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================================
// Celebration Card Component
// ============================================================================

function CelebrationCard({
  celebration,
  index,
  onClick,
}: {
  celebration: HistoricalCelebration;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        layout: { duration: 0.3 },
      }}
      onClick={onClick}
    >
      <Card className="h-full glass-orange cursor-pointer hover:glow-orange-strong transition-all duration-300 group overflow-hidden">
        {/* Image */}
        <div className="relative h-48 sm:h-56 overflow-hidden">
          <img
            src={celebration.imageUrl}
            alt={celebration.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Year Badge */}
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-primary/90 dark:bg-accent/90 text-white dark:text-slate-900 rounded-full text-sm font-bold">
            {celebration.year}
          </div>

          {/* Flag */}
          <div className="absolute top-4 left-4 w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-lg">
            <img
              src={`/flags/1x1/${celebration.countryCode}.svg`}
              alt={celebration.country}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <CardContent className="p-4 sm:p-6">
          {/* Title */}
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-2">
            {celebration.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-3">
            <MapPin className="w-4 h-4" />
            <span>{celebration.city}, {celebration.country}</span>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 line-clamp-3">
            {celebration.description}
          </p>

          {/* Attendance */}
          {celebration.attendance && (
            <div className="flex items-center gap-2 text-sm text-primary dark:text-accent font-medium">
              <Users className="w-4 h-4" />
              <span>{celebration.attendance.toLocaleString()} attendees</span>
            </div>
          )}

          {/* Read More */}
          <div className="mt-4 text-sm font-medium text-primary dark:text-accent hover:underline flex items-center gap-1">
            Read more <ExternalLink className="w-3 h-3" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ============================================================================
// Celebration Modal Component
// ============================================================================

function CelebrationModal({
  celebration,
  onClose,
}: {
  celebration: HistoricalCelebration;
  onClose: () => void;
}) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="fixed inset-4 sm:inset-8 md:inset-16 lg:inset-24 z-50 overflow-auto"
      >
        <Card className="glass-orange shadow-2xl max-w-4xl mx-auto">
          <CardContent className="p-6 sm:p-8 md:p-10">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
            >
              ✕
            </button>

            {/* Image */}
            <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden rounded-lg mb-6">
              <img
                src={celebration.imageUrl}
                alt={celebration.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 px-4 py-2 bg-primary/90 dark:bg-accent/90 text-white dark:text-slate-900 rounded-full text-lg font-bold">
                {celebration.year}
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-900 dark:text-white mb-4">
              {celebration.title}
            </h2>

            {/* Location & Attendance */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <MapPin className="w-5 h-5" />
                <span>{celebration.city}, {celebration.country}</span>
              </div>
              {celebration.attendance && (
                <div className="flex items-center gap-2 text-primary dark:text-accent font-medium">
                  <Users className="w-5 h-5" />
                  <span>{celebration.attendance.toLocaleString()} attendees</span>
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
              {celebration.description}
            </p>

            {/* Highlights */}
            <div className="mb-6">
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-3">
                Highlights
              </h3>
              <ul className="space-y-2">
                {celebration.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                    <Sparkles className="w-4 h-4 text-primary dark:text-accent mt-1 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Significance */}
            <div className="glass-orange-vivid p-4 sm:p-6 rounded-lg">
              <h3 className="text-sm uppercase tracking-wider text-primary dark:text-accent mb-2 font-semibold">
                Historical Significance
              </h3>
              <p className="text-slate-800 dark:text-white italic">
                {celebration.significance}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}
