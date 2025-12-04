import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import NumberFlow from "@number-flow/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import supabase from "../utils/supabase";
import ReactPlayer from "react-player";
import { Volume2, VolumeX } from "lucide-react";
import StreamCountdown from "./stream-countdown";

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
  warning_at?: string | null;
  deactivate_at?: string | null;
  created_at: string;
  updated_at: string;
}

export default function StreamComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [streams, setStreams] = useState<StreamLocation[]>([]);

  useEffect(() => {
    const fetchStreams = async () => {
      const { data, error } = await supabase
        .from('streams')
        .select('*');
      
      if (data) {
        setStreams(data as StreamLocation[]);
      }
    };

    fetchStreams();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getLocalTimeForZone = (gmtOffset: number): Date => {
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + gmtOffset * 1000);
    return zoneTime;
  };

  const getTimeComponents = (gmtOffset: number) => {
    const zoneTime = getLocalTimeForZone(gmtOffset);
    return {
      hours: zoneTime.getHours(),
      minutes: zoneTime.getMinutes(),
      seconds: zoneTime.getSeconds(),
    };
  };

  const getFormattedOffset = (offset: number): string => {
    const hours = Math.floor(Math.abs(offset) / 3600);
    const minutes = Math.floor((Math.abs(offset) % 3600) / 60);
    const sign = offset >= 0 ? "+" : "-";
    return `UTC${sign}${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
  };

  const getFlagUrl = (countryCode: string): string => {
    return `/flags/1x1/${countryCode.toLowerCase()}.svg`;
  };

  const getTimeUntil2026 = (gmtOffset: number): number => {
    const zoneTime = getLocalTimeForZone(gmtOffset);
    const nextYear = new Date(zoneTime.getFullYear() + 1, 0, 1, 0, 0, 0);
    return nextYear.getTime() - zoneTime.getTime();
  };

  // Filtrar y ordenar - mostrar streams según proximidad a medianoche
  const activeStreams = streams
    .filter((stream) => stream.status !== 'inactive') // Solo streams activos y en warning
    .map((location) => ({
      ...location,
      timeUntil: getTimeUntil2026(location.gmt_offset),
    }))
    .filter((location) => {
      const hoursUntil = location.timeUntil / (1000 * 60 * 60);
      const daysUntil = hoursUntil / 24;

      // Durante el año: mostrar todos los streams
      // Durante el día de Año Nuevo: filtrar por proximidad a medianoche
      if (daysUntil > 1) {
        return true; // Mostrar todos si faltan más de 1 día
      } else {
        return hoursUntil >= -1 && hoursUntil <= 6; // Solo cerca de medianoche
      }
    })
    .sort((a, b) => a.timeUntil - b.timeUntil)
    .slice(0, 3); // Solo mostrar máximo 3 streams

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Gradient Mesh Background - 2026 Theme */}
      <div className="fixed inset-0 gradient-mesh-orange opacity-20 dark:opacity-15 pointer-events-none" />
      <div className="fixed inset-0 bg-white/70 dark:bg-slate-950/85 pointer-events-none backdrop-blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl relative z-10">
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-16 sm:mb-20 md:mb-24 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-6 sm:mb-8"
          >
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-primary rounded-full animate-pulse glow-orange" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-slate-900 dark:text-white mb-6"
          >
            Live
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-8"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400"
          >
            {activeStreams.length} {activeStreams.length === 1 ? "Celebration" : "Celebrations"} Now
          </motion.p>
        </motion.div>

        {/* Streams - Vertical Stack */}
        <div className="space-y-16 sm:space-y-24 md:space-y-32">
          {activeStreams.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 sm:py-24 md:py-32"
            >
              <p className="text-xl sm:text-2xl font-light text-slate-400 dark:text-slate-600">
                Waiting
              </p>
              <div className="w-12 sm:w-16 h-px bg-slate-300 dark:bg-slate-700 mx-auto mt-6 sm:mt-8" />
            </motion.div>
          ) : (
            activeStreams.map((location, index) => (
              <MinimalStreamCard
                key={location.id}
                location={location}
                timeComponents={getTimeComponents(location.gmt_offset)}
                getFormattedOffset={getFormattedOffset}
                getFlagUrl={getFlagUrl}
                index={index}
              />
            ))
          )}
        </div>

        {/* Minimal Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-40 text-xs tracking-wider text-slate-400 dark:text-slate-600"
        >
          <div className="w-12 h-px bg-slate-300 dark:bg-slate-700 mx-auto mb-4" />
          <p>LIVE BROADCAST</p>
        </motion.div>
      </div>
    </div>
  );
}

// Minimal Stream Card Component
function MinimalStreamCard({
  location,
  timeComponents,
  getFormattedOffset,
  getFlagUrl,
  index,
}: {
  location: StreamLocation & { timeUntil: number };
  timeComponents: { hours: number; minutes: number; seconds: number };
  getFormattedOffset: (offset: number) => string;
  getFlagUrl: (code: string) => string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const hasEmbed = !!location.embed_url;

  // GSAP subtle hover
  useGSAP(() => {
    if (!cardRef.current) return;

    const handleMouseEnter = () => {
      gsap.to(cardRef.current, {
        x: 20,
        duration: 0.6,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(cardRef.current, {
        x: 0,
        duration: 0.6,
        ease: "power2.inOut",
      });
    };

    cardRef.current.addEventListener("mouseenter", handleMouseEnter);
    cardRef.current.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (cardRef.current) {
        cardRef.current.removeEventListener("mouseenter", handleMouseEnter);
        cardRef.current.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{
        duration: 1,
        delay: index * 0.2,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="relative group"
    >
      {/* Divider Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 group-hover:bg-primary dark:group-hover:bg-accent transition-colors duration-700 group-hover:glow-orange" />

      <div className="pl-6 sm:pl-8 md:pl-12 pr-2 sm:pr-4">
        {/* Location & Time Info */}
        <div className="flex items-baseline justify-between mb-8 sm:mb-10 md:mb-12">
          <div>
            <h2 className="text-sm sm:text-base md:text-lg font-light tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-2 sm:mb-3">
              {location.city}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-600">
              {getFormattedOffset(location.gmt_offset)}
            </p>
          </div>

          {/* Flag */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <img
              src={getFlagUrl(location.country_code)}
              alt={location.country}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>

        {/* Stream Video - Full Width with Glassmorphism */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <div className="relative aspect-video glass-orange overflow-hidden shadow-xl group-hover:glow-orange-strong transition-all duration-500">
            {hasEmbed && location.embed_url ? (
              location.platform === 'iframe' ? (
                <iframe
                  className="w-full h-full"
                  src={location.embed_url}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full">
                  {/* @ts-ignore */}
                  <ReactPlayer
                    src={location.embed_url}
                    width="100%"
                    height="100%"
                    playing
                    controls
                  />
                </div>
              )
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-1 h-1 bg-slate-400 dark:bg-slate-600 rounded-full mb-6 mx-auto" />
                  <p className="text-sm font-light text-slate-400 dark:text-slate-600 tracking-wider">
                    STANDBY
                  </p>
                </div>
              </div>
            )}

            {/* Live indicator - subtle */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 glass-orange-vivid rounded-full">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse glow-orange" />
                <span className="text-xs font-medium tracking-wider text-primary dark:text-accent uppercase">Live</span>
              </div>
              
              {/* Stream Warning Countdown */}
              {location.status === 'warning' && location.deactivate_at && (
                <StreamCountdown deactivateAt={location.deactivate_at} />
              )}
            </div>
          </div>
        </div>

        {/* Giant Time Display */}
        <div className="mb-6 sm:mb-8 md:mb-10">
          <div className="flex items-baseline gap-1 sm:gap-2 font-light tabular-nums justify-end">
            <NumberFlow
              value={timeComponents.hours}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
            />
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-300 dark:text-slate-700">:</span>
            <NumberFlow
              value={timeComponents.minutes}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
            />
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-300 dark:text-slate-700">:</span>
            <NumberFlow
              value={timeComponents.seconds}
              format={{ minimumIntegerDigits: 2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Country Name - Bottom */}
        <div className="text-right">
          <p className="text-lg sm:text-xl md:text-2xl font-light text-slate-700 dark:text-slate-300 mb-1 sm:mb-2">
            {location.country}
          </p>
          <p className="text-xs tracking-widest uppercase text-slate-400 dark:text-slate-600">
            {location.timezone.split("/").pop()}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
