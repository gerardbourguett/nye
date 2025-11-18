import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Card, CardContent } from "~/components/ui/card";
import { TRADITIONS, getTraditionsByContinent, type Tradition } from "~/lib/traditions-data";
import { Globe, Sparkles, Heart, MapPin } from "lucide-react";

type FilterType = "all" | Tradition["continent"];

export default function TraditionsComponent() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredTraditions = useMemo(() => {
    if (filter === "all") return TRADITIONS;
    return getTraditionsByContinent(filter);
  }, [filter]);

  const continents = [
    { value: "all" as const, label: "All Traditions", count: TRADITIONS.length },
    { value: "Asia" as const, label: "Asia", count: getTraditionsByContinent("Asia").length },
    { value: "Europe" as const, label: "Europe", count: getTraditionsByContinent("Europe").length },
    { value: "Americas" as const, label: "Americas", count: getTraditionsByContinent("Americas").length },
    { value: "Africa" as const, label: "Africa", count: getTraditionsByContinent("Africa").length },
    { value: "Oceania" as const, label: "Oceania", count: getTraditionsByContinent("Oceania").length },
  ].filter(c => c.count > 0);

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
            <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-primary dark:text-accent" />
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-accent animate-pulse" />
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-slate-900 dark:text-white mb-4 sm:mb-6">
            World Traditions
          </h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-6 sm:mb-8"
          />

          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-light">
            Discover how cultures around the world celebrate the arrival of a new year
          </p>
        </motion.div>

        {/* Continent Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 sm:mb-16"
        >
          {continents.map((continent) => (
            <button
              key={continent.value}
              onClick={() => setFilter(continent.value)}
              className={`
                px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium
                transition-all duration-300
                ${
                  filter === continent.value
                    ? "bg-primary dark:bg-accent text-white dark:text-slate-900 shadow-lg glow-orange scale-105"
                    : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
                }
              `}
            >
              {continent.label}
              <span className="ml-2 text-xs opacity-70">({continent.count})</span>
            </button>
          ))}
        </motion.div>

        {/* Traditions Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredTraditions.map((tradition, index) => (
            <TraditionCard key={tradition.id} tradition={tradition} index={index} />
          ))}
        </motion.div>

        {/* Fun Fact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-center mt-20 sm:mt-24 md:mt-32"
        >
          <div className="w-12 h-px bg-slate-300 dark:bg-slate-700 mx-auto mb-6" />
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-500 font-light max-w-2xl mx-auto">
            Despite our different traditions, we all share the universal hope for a brighter tomorrow
          </p>
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-primary dark:text-accent mx-auto mt-6 opacity-50" />
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================================
// Tradition Card Component
// ============================================================================

function TraditionCard({ tradition, index }: { tradition: Tradition; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);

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
    >
      <Card
        className="h-full glass-orange cursor-pointer hover:glow-orange-strong transition-all duration-300 group overflow-hidden"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <CardContent className="p-6 sm:p-8">
          {/* Country Header */}
          <div className="flex items-start justify-between mb-4 sm:mb-6">
            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl" aria-label={tradition.country}>
                {tradition.emoji}
              </span>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  {tradition.country}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {tradition.continent}
                </p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="text-primary dark:text-accent"
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
          </div>

          {/* Tradition Title */}
          <h4 className="text-xl sm:text-2xl font-light text-slate-800 dark:text-slate-100 mb-3 sm:mb-4">
            {tradition.title}
          </h4>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4 sm:mb-6">
            {tradition.description}
          </p>

          {/* Expandable Details */}
          <motion.div
            initial={false}
            animate={{
              height: isExpanded ? "auto" : 0,
              opacity: isExpanded ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 sm:pt-6 border-t border-slate-200 dark:border-slate-700">
              {/* Details List */}
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                {tradition.details.map((detail, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                  >
                    <span className="text-primary dark:text-accent mt-1">•</span>
                    <span>{detail}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Symbolism */}
              <div className="glass-orange-vivid p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm font-semibold text-primary dark:text-accent mb-1 sm:mb-2 uppercase tracking-wider">
                  Symbolism
                </p>
                <p className="text-sm sm:text-base text-slate-800 dark:text-white italic">
                  {tradition.symbolism}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Expand/Collapse Button */}
          <button
            className="mt-4 text-sm sm:text-base font-medium text-primary dark:text-accent hover:underline focus:outline-none"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
          >
            {isExpanded ? "Show less" : "Learn more →"}
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
