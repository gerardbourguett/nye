import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import NumberFlow from "@number-flow/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface StreamLocation {
  id: string;
  city: string;
  country: string;
  countryCode: string;
  timezone: string;
  gmtOffset: number;
  embedUrl?: string;
}

// NOTE: Update these URLs closer to New Year's Eve with live stream links
// Most news channels announce their NYE live streams 1-2 weeks before the event
// YouTube URLs can be in format: youtube.com/watch?v=VIDEO_ID or youtube.com/live/VIDEO_ID
// See LIVE_STREAMS.md for instructions on how to update these URLs
const STREAM_LOCATIONS: StreamLocation[] = [
  {
    id: "1",
    city: "Auckland",
    country: "New Zealand",
    countryCode: "nz",
    timezone: "Pacific/Auckland",
    gmtOffset: 46800, // UTC+13
    // TVNZ or 1News typically streams Auckland NYE celebrations
    // Example: 24/7 stream from New Zealand
    embedUrl: "https://www.youtube.com/watch?v=DlBTPWJQGKI", // NZ scenic stream
  },
  {
    id: "2",
    city: "Sydney",
    country: "Australia",
    countryCode: "au",
    timezone: "Australia/Sydney",
    gmtOffset: 39600, // UTC+11
    // ABC News Australia or 7News streams Sydney NYE fireworks
    // Example: ABC News Australia 24/7 stream
    embedUrl: "https://www.youtube.com/watch?v=vOTiJkg1voo", // ABC News 24/7
  },
  {
    id: "3",
    city: "Tokyo",
    country: "Japan",
    countryCode: "jp",
    timezone: "Asia/Tokyo",
    gmtOffset: 32400, // UTC+9
    // NHK World or TBS News streams Tokyo celebrations
    // Example: NHK World Japan 24/7 stream
    embedUrl: "https://www.youtube.com/watch?v=f0lYkdA-Gtw", // NHK World
  },
  {
    id: "4",
    city: "Bishkek",
    country: "Kyrgyzstan",
    countryCode: "kg",
    timezone: "Asia/Bishkek",
    gmtOffset: 21600, // UTC+6
    // Local Kyrgyz channels stream Ala-Too Square celebrations
    // Example: Kyrgyz scenic/city stream
    embedUrl: "https://www.youtube.com/watch?v=W_sJchcIEB8", // Central Asia stream
  },
  {
    id: "5",
    city: "Athens",
    country: "Greece",
    countryCode: "gr",
    timezone: "Europe/Athens",
    gmtOffset: 7200, // UTC+2
    // ERT or Greek news channels stream Syntagma Square
    // Example: Athens city stream
    embedUrl: "https://www.youtube.com/watch?v=wCcMSegETDw", // Athens stream
  },
  {
    id: "6",
    city: "Reykjavik",
    country: "Iceland",
    countryCode: "is",
    timezone: "Atlantic/Reykjavik",
    gmtOffset: 0, // UTC+0
    // RÚV (Iceland National Broadcasting) streams Reykjavik fireworks
    // Example: Iceland scenic stream
    embedUrl: "https://www.youtube.com/watch?v=KZ0dVF4K0zY", // Iceland stream
  },
  {
    id: "7",
    city: "Santiago",
    country: "Chile",
    countryCode: "cl",
    timezone: "America/Santiago",
    gmtOffset: -10800, // UTC-3
    // TVN Chile or 24 Horas streams Valparaíso fireworks
    // Example: 24 Horas Chile 24/7 news stream
    embedUrl: "https://www.youtube.com/watch?v=NXN2yzstreE", // 24 Horas Chile
  },
];

export default function StreamComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());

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

  const getYouTubeEmbedUrl = (url: string): string => {
    try {
      const urlObj = new URL(url);
      let videoId = "";

      if (urlObj.pathname.includes("/live/")) {
        videoId = urlObj.pathname.split("/live/")[1];
      } else if (urlObj.searchParams.has("v")) {
        videoId = urlObj.searchParams.get("v") || "";
      }

      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;
    } catch {
      return "";
    }
  };

  // Filtrar y ordenar - mostrar streams según proximidad a medianoche
  const activeStreams = STREAM_LOCATIONS
    .map((location) => ({
      ...location,
      timeUntil: getTimeUntil2026(location.gmtOffset),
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
                timeComponents={getTimeComponents(location.gmtOffset)}
                getFormattedOffset={getFormattedOffset}
                getFlagUrl={getFlagUrl}
                getYouTubeEmbedUrl={getYouTubeEmbedUrl}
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
  getYouTubeEmbedUrl,
  index,
}: {
  location: StreamLocation & { timeUntil: number };
  timeComponents: { hours: number; minutes: number; seconds: number };
  getFormattedOffset: (offset: number) => string;
  getFlagUrl: (code: string) => string;
  getYouTubeEmbedUrl: (url: string) => string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const hasEmbed = !!location.embedUrl;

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
              {getFormattedOffset(location.gmtOffset)}
            </p>
          </div>

          {/* Flag */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <img
              src={getFlagUrl(location.countryCode)}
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
            {hasEmbed && location.embedUrl ? (
              <iframe
                className="w-full h-full"
                src={getYouTubeEmbedUrl(location.embedUrl)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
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
            <div className="absolute top-4 left-4 z-10">
              <div className="flex items-center gap-2 px-3 py-1.5 glass-orange-vivid rounded-full">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse glow-orange" />
                <span className="text-xs font-medium tracking-wider text-primary dark:text-accent uppercase">Live</span>
              </div>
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
