import { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { Grid3x3, Square, Grid2x2, LayoutGrid, Maximize2, Minimize2, Play, Clock } from "lucide-react";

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
// See LIVE_STREAMS.md for instructions
const ALL_STREAMS: StreamLocation[] = [
  {
    id: "1",
    city: "Auckland",
    country: "New Zealand",
    countryCode: "nz",
    timezone: "Pacific/Auckland",
    gmtOffset: 46800, // UTC+13
    embedUrl: "https://www.youtube.com/watch?v=DlBTPWJQGKI",
  },
  {
    id: "2",
    city: "Sydney",
    country: "Australia",
    countryCode: "au",
    timezone: "Australia/Sydney",
    gmtOffset: 39600, // UTC+11
    embedUrl: "https://www.youtube.com/watch?v=vOTiJkg1voo",
  },
  {
    id: "3",
    city: "Tokyo",
    country: "Japan",
    countryCode: "jp",
    timezone: "Asia/Tokyo",
    gmtOffset: 32400, // UTC+9
    embedUrl: "https://www.youtube.com/watch?v=f0lYkdA-Gtw",
  },
  {
    id: "4",
    city: "Bishkek",
    country: "Kyrgyzstan",
    countryCode: "kg",
    timezone: "Asia/Bishkek",
    gmtOffset: 21600, // UTC+6
    embedUrl: "https://www.youtube.com/watch?v=W_sJchcIEB8",
  },
  {
    id: "5",
    city: "Athens",
    country: "Greece",
    countryCode: "gr",
    timezone: "Europe/Athens",
    gmtOffset: 7200, // UTC+2
    embedUrl: "https://www.youtube.com/watch?v=wCcMSegETDw",
  },
  {
    id: "6",
    city: "Reykjavik",
    country: "Iceland",
    countryCode: "is",
    timezone: "Atlantic/Reykjavik",
    gmtOffset: 0, // UTC+0
    embedUrl: "https://www.youtube.com/watch?v=KZ0dVF4K0zY",
  },
  {
    id: "7",
    city: "Santiago",
    country: "Chile",
    countryCode: "cl",
    timezone: "America/Santiago",
    gmtOffset: -10800, // UTC-3
    embedUrl: "https://www.youtube.com/watch?v=NXN2yzstreE",
  },
];

type LayoutMode = "single" | "dual" | "quad" | "hex";

export default function MultiStreamViewer() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedStreams, setSelectedStreams] = useState<string[]>([ALL_STREAMS[0].id]);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("single");
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const maxStreams = useMemo(() => {
    switch (layoutMode) {
      case "single": return 1;
      case "dual": return 2;
      case "quad": return 4;
      case "hex": return 6;
      default: return 1;
    }
  }, [layoutMode]);

  const getYouTubeEmbedUrl = (url: string): string => {
    try {
      const urlObj = new URL(url);
      let videoId = "";
      if (urlObj.pathname.includes("/live/")) {
        videoId = urlObj.pathname.split("/live/")[1];
      } else if (urlObj.searchParams.has("v")) {
        videoId = urlObj.searchParams.get("v") || "";
      }
      return `https://www.youtube.com/embed/${videoId}?autoplay=0&mute=0`;
    } catch {
      return "";
    }
  };

  const getLocalTimeForZone = (gmtOffset: number): Date => {
    const utcTime = currentTime.getTime() + currentTime.getTimezoneOffset() * 60000;
    return new Date(utcTime + gmtOffset * 1000);
  };

  const getTimeUntil2026 = (gmtOffset: number): number => {
    const zoneTime = getLocalTimeForZone(gmtOffset);
    const nextYear = new Date(zoneTime.getFullYear() + 1, 0, 1, 0, 0, 0);
    return nextYear.getTime() - zoneTime.getTime();
  };

  const toggleStreamSelection = (streamId: string) => {
    setSelectedStreams(prev => {
      if (prev.includes(streamId)) {
        return prev.filter(id => id !== streamId);
      } else {
        if (prev.length >= maxStreams) {
          return [...prev.slice(1), streamId];
        }
        return [...prev, streamId];
      }
    });
  };

  const activeStreams = ALL_STREAMS.filter(stream =>
    selectedStreams.includes(stream.id)
  ).slice(0, maxStreams);

  const getGridClass = () => {
    switch (layoutMode) {
      case "single": return "grid-cols-1";
      case "dual": return "grid-cols-1 md:grid-cols-2";
      case "quad": return "grid-cols-1 sm:grid-cols-2";
      case "hex": return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className={`${isTheaterMode ? "" : "container mx-auto px-4 py-6"}`}>
        {/* Header & Controls */}
        {!isTheaterMode && (
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                  🎬 Multi-Stream Viewer
                </h1>
                <p className="text-slate-400">Watch multiple New Year celebrations simultaneously</p>
              </div>

              {/* Layout Controls */}
              <div className="flex items-center gap-2 bg-slate-900 p-2 rounded-lg">
                <button
                  onClick={() => setLayoutMode("single")}
                  className={`p-2 rounded transition-colors ${
                    layoutMode === "single"
                      ? "bg-primary text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                  title="Single View"
                >
                  <Square className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setLayoutMode("dual")}
                  className={`p-2 rounded transition-colors ${
                    layoutMode === "dual"
                      ? "bg-primary text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                  title="Dual View"
                >
                  <Grid2x2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setLayoutMode("quad")}
                  className={`p-2 rounded transition-colors ${
                    layoutMode === "quad"
                      ? "bg-primary text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                  title="Quad View"
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setLayoutMode("hex")}
                  className={`p-2 rounded transition-colors ${
                    layoutMode === "hex"
                      ? "bg-primary text-white"
                      : "text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                  title="6-Stream View"
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <div className="w-px h-6 bg-slate-700 mx-1" />
                <button
                  onClick={() => setIsTheaterMode(!isTheaterMode)}
                  className="p-2 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  title="Theater Mode"
                >
                  {isTheaterMode ? (
                    <Minimize2 className="w-5 h-5" />
                  ) : (
                    <Maximize2 className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Stream Selection Pills */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm text-slate-400 py-2">Select streams ({selectedStreams.length}/{maxStreams}):</span>
              {ALL_STREAMS.map(stream => {
                const isSelected = selectedStreams.includes(stream.id);
                const timeUntil = getTimeUntil2026(stream.gmtOffset);
                const hoursUntil = timeUntil / (1000 * 60 * 60);
                const isLive = hoursUntil <= 24;

                return (
                  <button
                    key={stream.id}
                    onClick={() => toggleStreamSelection(stream.id)}
                    disabled={!isSelected && selectedStreams.length >= maxStreams}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all
                      ${isSelected
                        ? "bg-primary text-white glow-orange"
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                      }
                      ${!isSelected && selectedStreams.length >= maxStreams ? "opacity-50 cursor-not-allowed" : ""}
                    `}
                  >
                    <img
                      src={`/flags/1x1/${stream.countryCode}.svg`}
                      alt={stream.country}
                      className="w-4 h-4 rounded-full"
                    />
                    <span>{stream.city}</span>
                    {isLive && <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Stream Grid */}
        <div className={`grid ${getGridClass()} gap-4 ${isTheaterMode ? "h-screen" : ""}`}>
          {activeStreams.map((stream, index) => (
            <StreamPlayer
              key={stream.id}
              stream={stream}
              embedUrl={stream.embedUrl ? getYouTubeEmbedUrl(stream.embedUrl) : ""}
              getLocalTimeForZone={getLocalTimeForZone}
              getTimeUntil2026={getTimeUntil2026}
              isTheaterMode={isTheaterMode}
              onRemove={() => toggleStreamSelection(stream.id)}
            />
          ))}
        </div>

        {/* Empty State */}
        {activeStreams.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Play className="w-16 h-16 text-slate-700 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No streams selected</h3>
            <p className="text-slate-400">Select streams from the list above to start watching</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Individual Stream Player
function StreamPlayer({
  stream,
  embedUrl,
  getLocalTimeForZone,
  getTimeUntil2026,
  isTheaterMode,
  onRemove,
}: {
  stream: StreamLocation;
  embedUrl: string;
  getLocalTimeForZone: (offset: number) => Date;
  getTimeUntil2026: (offset: number) => number;
  isTheaterMode: boolean;
  onRemove: () => void;
}) {
  const zoneTime = getLocalTimeForZone(stream.gmtOffset);
  const timeUntil = getTimeUntil2026(stream.gmtOffset);
  const hoursUntil = timeUntil / (1000 * 60 * 60);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative group bg-slate-900 rounded-lg overflow-hidden"
    >
      {/* Stream Video */}
      <div className={`relative ${isTheaterMode ? "h-full" : "aspect-video"} bg-slate-800`}>
        {embedUrl ? (
          <iframe
            className="w-full h-full"
            src={embedUrl}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Clock className="w-12 h-12 text-slate-600 mb-4 mx-auto" />
              <p className="text-slate-500">Stream will be available closer to New Year</p>
            </div>
          </div>
        )}

        {/* Overlay Info */}
        {!isTheaterMode && (
          <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={`/flags/1x1/${stream.countryCode}.svg`}
                  alt={stream.country}
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <h3 className="font-semibold text-white">{stream.city}</h3>
                  <p className="text-xs text-slate-300">{stream.country}</p>
                </div>
              </div>
              <button
                onClick={onRemove}
                className="p-1.5 bg-red-500/80 hover:bg-red-500 rounded-full transition-colors"
              >
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Live Badge */}
        {hoursUntil <= 24 && (
          <div className="absolute bottom-4 left-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500 rounded-full">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-xs font-bold text-white uppercase">Live</span>
            </div>
          </div>
        )}
      </div>

      {/* Stream Info Footer */}
      {!isTheaterMode && (
        <div className="p-4 bg-slate-900">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-white">
                {zoneTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
              <p className="text-xs text-slate-400">{stream.timezone}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Time until 2026</p>
              <p className="text-sm font-medium text-white">
                {Math.floor(hoursUntil / 24)}d {Math.floor(hoursUntil % 24)}h
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
