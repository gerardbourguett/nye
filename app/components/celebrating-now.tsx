import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Clock, Tv } from "lucide-react";
import { Link } from "react-router";
import timezoneData from "~/lib/timezone.json";
import { getTargetMidnightUTC } from "~/config/test-mode";
import supabase from "~/utils/supabase";

interface Timezone {
  countryCode: string;
  countryName: string;
  zoneName: string;
  gmtOffset: number;
  timestamp: number;
}

interface CelebratingZone extends Timezone {
  timeUntilMidnight: number; // milliseconds
  isCelebrating: boolean;
  minutesUntil: number;
  secondsUntil: number;
}

interface StreamLocation {
  id: string;
  city: string;
  country: string;
  country_code: string;
  timezone: string;
  gmt_offset: number;
  embed_url?: string;
  platform: string;
  status: 'active' | 'warning' | 'inactive';
}

export default function CelebratingNow() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [availableStreams, setAvailableStreams] = useState<StreamLocation[]>([]);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Fetch available streams from Supabase
  useEffect(() => {
    const fetchStreams = async () => {
      const { data, error } = await supabase.from('streams').select('*');
      if (data && !error) {
        setAvailableStreams(data as StreamLocation[]);
      }
    };

    fetchStreams();

    // Subscribe to real-time updates
    const subscription = supabase
      .channel('celebrating-streams')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'streams' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setAvailableStreams(prev => [...prev, payload.new as StreamLocation]);
        } else if (payload.eventType === 'UPDATE') {
          setAvailableStreams(prev => prev.map(s => s.id === payload.new.id ? payload.new as StreamLocation : s));
        } else if (payload.eventType === 'DELETE') {
          setAvailableStreams(prev => prev.filter(s => s.id !== payload.old.id));
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  // Get celebrating zones (within ±30 minutes of midnight)
  const celebratingZones = useMemo((): CelebratingZone[] => {
    const now = currentTime;
    const zones: CelebratingZone[] = [];

    const typedTimezones = timezoneData.zones as Timezone[];

    typedTimezones.forEach((zone) => {
      const midnightUTC = getTargetMidnightUTC(zone.gmtOffset / 3600);
      const diff = now.getTime() - midnightUTC;
      const thirtyMinutes = 30 * 60 * 1000;

      // Check if within ±30 minutes of midnight
      if (diff >= -thirtyMinutes && diff < thirtyMinutes) {
        const timeUntilMidnight = midnightUTC - now.getTime();
        const isCelebrating = diff >= 0; // Already past midnight
        const absTime = Math.abs(timeUntilMidnight);
        const minutesUntil = Math.floor(absTime / 60000);
        const secondsUntil = Math.floor((absTime % 60000) / 1000);

        zones.push({
          ...zone,
          timeUntilMidnight,
          isCelebrating,
          minutesUntil,
          secondsUntil,
        });
      }
    });

    // Sort by time until midnight (celebrating first, then closest to midnight)
    return zones.sort((a, b) => {
      if (a.isCelebrating && !b.isCelebrating) return -1;
      if (!a.isCelebrating && b.isCelebrating) return 1;
      return Math.abs(a.timeUntilMidnight) - Math.abs(b.timeUntilMidnight);
    }); // Removed slice to show ALL celebrating zones
  }, [currentTime]);

  if (celebratingZones.length === 0) {
    return null;
  }

  return (
    <div className="w-full py-12 sm:py-16 md:py-20 bg-gradient-to-b from-orange-50 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <Sparkles className="w-10 h-10 text-primary dark:text-accent" />
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-slate-900 dark:text-white">
              Celebrating Now
            </h2>
            <Sparkles className="w-10 h-10 text-primary dark:text-accent" />
          </motion.div>
          <p className="text-sm sm:text-base tracking-widest uppercase text-slate-500 dark:text-slate-400">
            Live New Year Celebrations Around the World
          </p>
        </motion.div>

        {/* Celebrating Zones Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {celebratingZones.map((zone, index) => (
              <CelebrationCard
                key={zone.zoneName}
                zone={zone}
                availableStreams={availableStreams}
                index={index}
              />
            ))}
          </div>
        </AnimatePresence>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-center mt-12 text-xs sm:text-sm text-slate-500 dark:text-slate-400"
        >
          <p>Showing zones within 30 minutes of midnight • Updates in real-time</p>
        </motion.div>
      </div>
    </div>
  );
}

interface CelebrationCardProps {
  zone: CelebratingZone;
  index: number;
  availableStreams: StreamLocation[];
}

function CelebrationCard({ zone, index, availableStreams }: CelebrationCardProps) {
  const cityName = zone.zoneName.split("/").pop()?.replace(/_/g, " ") || zone.zoneName;
  
  // Check if there's a stream available for this zone
  const hasStream = useMemo(() => {
    return availableStreams.some(stream => {
      // Match by city name or timezone
      const streamCity = stream.city.toLowerCase();
      const zoneCityLower = cityName.toLowerCase();
      const countryMatch = stream.country_code.toLowerCase() === zone.countryCode.toLowerCase();
      
      return (streamCity.includes(zoneCityLower) || zoneCityLower.includes(streamCity)) && countryMatch && stream.status !== 'inactive';
    });
  }, [availableStreams, cityName, zone.countryCode]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -20 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      className="relative group"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 dark:from-accent/20 dark:to-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Card */}
      <div className={`
        relative glass-orange-vivid rounded-2xl p-6 sm:p-8
        border-2 transition-all duration-300
        ${zone.isCelebrating 
          ? "border-primary dark:border-accent shadow-2xl glow-orange" 
          : "border-orange-200 dark:border-orange-900 hover:border-primary dark:hover:border-accent"
        }
      `}>
        {/* Celebration Badge */}
        {zone.isCelebrating && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-3 -right-3"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-primary dark:bg-accent text-white dark:text-slate-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg"
            >
              🎉 LIVE
            </motion.div>
          </motion.div>
        )}

        {/* Flag */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg border-4 border-white dark:border-slate-800"
        >
          <img
            src={`/flags/1x1/${zone.countryCode.toLowerCase()}.svg`}
            alt={zone.countryName}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Country & City */}
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1 text-center">
          {zone.countryName}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 text-center">
          {cityName}
        </p>

        {/* Countdown / Time Since */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary dark:text-accent" />
            <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {zone.isCelebrating ? "Celebrating for" : "Countdown"}
            </span>
          </div>
          
          <motion.div
            key={`${zone.minutesUntil}-${zone.secondsUntil}`}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className={`
              text-3xl sm:text-4xl font-light tabular-nums
              ${zone.isCelebrating 
                ? "text-primary dark:text-accent" 
                : "text-slate-700 dark:text-slate-300"
              }
            `}
          >
            {zone.minutesUntil.toString().padStart(2, "0")}:
            {zone.secondsUntil.toString().padStart(2, "0")}
          </motion.div>
        </div>

        {/* Watch Live Button */}
        {hasStream ? (
          <Link 
            to={`/stream?search=${encodeURIComponent(cityName)}`}
            className={`
              mt-4 w-full py-2.5 px-4 rounded-lg font-semibold text-center
              flex items-center justify-center gap-2
              transition-all duration-300
              ${zone.isCelebrating 
                ? "bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg hover:shadow-primary/50 hover:scale-105" 
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }
            `}
          >
            <Tv className="w-4 h-4" />
            <span className="text-sm">
              {zone.isCelebrating ? "Watch Live Now" : "View Stream"}
            </span>
          </Link>
        ) : (
          <div 
            className="
              mt-4 w-full py-2.5 px-4 rounded-lg font-semibold text-center
              flex items-center justify-center gap-2
              bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600
              cursor-not-allowed opacity-60
            "
            title="Stream not available yet"
          >
            <Tv className="w-4 h-4" />
            <span className="text-sm">Stream Coming Soon</span>
          </div>
        )}

        {/* Confetti Animation for celebrating zones */}
        {zone.isCelebrating && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, x: Math.random() * 100 + "%", opacity: 1 }}
                animate={{
                  y: "100%",
                  x: `calc(${Math.random() * 100}% + ${(Math.random() - 0.5) * 40}px)`,
                  rotate: Math.random() * 720,
                  opacity: 0,
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "linear",
                }}
                className={`
                  absolute w-2 h-2 rounded-full
                  ${i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-accent" : "bg-yellow-400"}
                `}
              />
            ))}
          </div>
        )}

        {/* Pulse Effect for celebrating zones */}
        {zone.isCelebrating && (
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 border-2 border-primary dark:border-accent rounded-2xl"
          />
        )}
      </div>
    </motion.div>
  );
}
