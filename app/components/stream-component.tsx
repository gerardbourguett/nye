import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Radio, Clock, MapPin, Maximize2 } from "lucide-react";
import { Card, CardContent } from "~/components/ui/card";

interface StreamLocation {
  id: string;
  city: string;
  country: string;
  countryCode: string;
  timezone: string;
  gmtOffset: number;
  embedUrl?: string; // Para YouTube, Twitch, etc.
}

const STREAM_LOCATIONS: StreamLocation[] = [
  {
    id: "1",
    city: "Auckland",
    country: "New Zealand",
    countryCode: "nz",
    timezone: "Pacific/Auckland",
    gmtOffset: 46800, // UTC+13
    embedUrl: "https://www.youtube.com/live/E_2YyW2WWrM",
  },
  {
    id: "2",
    city: "Sydney",
    country: "Australia",
    countryCode: "au",
    timezone: "Australia/Sydney",
    gmtOffset: 39600, // UTC+11
    embedUrl: "https://www.youtube.com/live/5uZa3-RMFos",
  },
  {
    id: "3",
    city: "Tokyo",
    country: "Japan",
    countryCode: "jp",
    timezone: "Asia/Tokyo",
    gmtOffset: 32400, // UTC+9
    embedUrl: "https://www.youtube.com/live/_k-5U7IeK8g",
  },
  {
    id: "4",
    city: "Bishkek",
    country: "Kyrgyzstan",
    countryCode: "kg",
    timezone: "Asia/Bishkek",
    gmtOffset: 21600, // UTC+6
    embedUrl: "https://www.youtube.com/live/GQRnp3GLx1U",
  },
  {
    id: "5",
    city: "Berlin",
    country: "Germany",
    countryCode: "de",
    timezone: "Europe/Berlin",
    gmtOffset: 3600, // UTC+1
    embedUrl: "https://www.youtube.com/live/61b3Jty73Zo",
  },
  {
    id: "6",
    city: "Santiago",
    country: "Chile",
    countryCode: "cl",
    timezone: "America/Santiago",
    gmtOffset: -10800, // UTC-3
    embedUrl: "https://www.youtube.com/live/8w5RcuHgyck",
  },
];

export default function StreamComponent() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedStream, setSelectedStream] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getLocalTimeForZone = (gmtOffset: number): string => {
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + gmtOffset * 1000);

    return zoneTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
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
    const now = new Date();
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    const zoneTime = new Date(utcTime + gmtOffset * 1000);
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

  // Ordenar por cercanía a medianoche
  const sortedLocations = [...STREAM_LOCATIONS].sort(
    (a, b) => getTimeUntil2026(a.gmtOffset) - getTimeUntil2026(b.gmtOffset)
  );

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full"
            >
              <Radio size={32} className="text-red-600 dark:text-red-400" />
            </motion.div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4">
            Global Live Streams
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Watch the world celebrate the arrival of 2026 across different time zones
          </p>

          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-red-600 dark:text-red-400">
              LIVE
            </span>
          </div>
        </motion.div>

        {/* Streams Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`max-w-7xl mx-auto ${
            selectedStream
              ? "grid grid-cols-1"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          }`}
        >
          {sortedLocations.map((location, index) => {
            const timeUntil = getTimeUntil2026(location.gmtOffset);
            const isNewYearSoon = timeUntil < 24 * 60 * 60 * 1000;
            const isExpanded = selectedStream === location.id;

            return (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={isExpanded ? "col-span-full" : ""}
              >
                <Card
                  className={`border overflow-hidden transition-all duration-300 ${
                    isNewYearSoon
                      ? "border-sky-300 dark:border-sky-700 shadow-lg shadow-sky-500/20"
                      : "border-slate-200 dark:border-slate-800"
                  } ${
                    isExpanded
                      ? "shadow-2xl"
                      : "hover:shadow-xl hover:border-sky-300 dark:hover:border-sky-700"
                  }`}
                >
                  {/* Stream Header */}
                  <div
                    className={`flex items-center justify-between p-4 border-b ${
                      isNewYearSoon
                        ? "bg-gradient-to-r from-sky-50 to-sky-100 dark:from-sky-950/50 dark:to-sky-900/30 border-sky-200 dark:border-sky-800"
                        : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white dark:border-slate-700">
                        <img
                          src={getFlagUrl(location.countryCode)}
                          alt={`${location.country} flag`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white">
                          {location.city}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {location.country}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        setSelectedStream(isExpanded ? null : location.id)
                      }
                      className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      <Maximize2
                        size={18}
                        className="text-slate-600 dark:text-slate-400"
                      />
                    </button>
                  </div>

                  {/* Stream Video Area */}
                  <CardContent className="p-0">
                    <div
                      className={`${
                        isExpanded ? "aspect-video" : "aspect-video"
                      } bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center relative overflow-hidden`}
                    >
                      {location.embedUrl ? (
                        <iframe
                          className="w-full h-full absolute inset-0"
                          src={getYouTubeEmbedUrl(location.embedUrl)}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div className="text-center p-8">
                          <div className="mb-4">
                            <div className="inline-block p-4 bg-white dark:bg-slate-800 rounded-full mb-3">
                              <Radio
                                size={isExpanded ? 48 : 32}
                                className="text-slate-400"
                              />
                            </div>
                          </div>
                          <p className="text-slate-500 dark:text-slate-400 text-sm">
                            Stream placeholder
                          </p>
                          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                            Add your video embed URL
                          </p>
                        </div>
                      )}

                      {/* Live Badge */}
                      <div className="absolute top-3 left-3 z-10">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500 rounded-full shadow-lg">
                          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                          <span className="text-white text-xs font-bold">
                            LIVE
                          </span>
                        </div>
                      </div>

                      {/* Near Midnight Badge */}
                      {isNewYearSoon && (
                        <div className="absolute top-3 right-3 z-10">
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-sky-500 rounded-full shadow-lg">
                            <Clock size={14} className="text-white" />
                            <span className="text-white text-xs font-bold">
                              NEAR MIDNIGHT
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Stream Info */}
                    <div className="p-4 bg-white dark:bg-slate-900">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <MapPin size={14} />
                          <span>{location.timezone}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                            {getFormattedOffset(location.gmtOffset)}
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 text-center">
                        <div className="text-2xl font-mono font-bold text-sky-600 dark:text-sky-400">
                          {getLocalTimeForZone(location.gmtOffset)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 text-slate-500 dark:text-slate-400 text-sm"
        >
          <p>
            Watching {STREAM_LOCATIONS.length} locations worldwide • Sorted by
            countdown to 2026
          </p>
        </motion.div>
      </div>
    </div>
  );
}
