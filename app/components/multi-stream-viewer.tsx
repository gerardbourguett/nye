import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Grid3x3, Square, Grid2x2, LayoutGrid, Maximize2, Play, Clock, Volume2, VolumeX, X, Search, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router";
import supabase from "../utils/supabase";
import ReactPlayer from "react-player";
import YouTubePlayer from "./youtube-player";
import toast, { Toaster } from "react-hot-toast";
import { useStreamNotifications } from "~/hooks/use-stream-notifications";
import StreamCountdown, { StreamCountdownCompact } from "./stream-countdown";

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

// NOTE: Update these URLs closer to New Year's Eve with live stream links
// See LIVE_STREAMS.md for instructions


type LayoutMode = "single" | "dual" | "quad" | "hex";

export default function MultiStreamViewer() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [streams, setStreams] = useState<StreamLocation[]>([]);
  const [selectedStreams, setSelectedStreams] = useState<string[]>([]);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("single");
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredStreamId, setHoveredStreamId] = useState<string | null>(null);
  const { notifyNewStream } = useStreamNotifications();
  const [searchParams] = useSearchParams();

  // Read search parameter from URL on mount
  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    // Initial fetch
    const fetchStreams = async () => {
      const { data, error } = await supabase.from('streams').select('*');
      
      if (error) {
        return;
      }
      
      if (data) {
        setStreams(data as StreamLocation[]);
        // Select first stream by default if none selected
        if (selectedStreams.length === 0 && data.length > 0) {
          setSelectedStreams([data[0].id]);
        }
      }
    };

    fetchStreams();

    // Realtime subscription
    const subscription = supabase
      .channel('streams-channel')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'streams' }, (payload) => {
        
        if (payload.eventType === 'INSERT') {
          const newStream = payload.new as StreamLocation;
          setStreams(prev => [...prev, newStream]);
          
          // Show notification for new stream
          notifyNewStream({
            id: newStream.id,
            city: newStream.city,
            country: newStream.country,
            country_code: newStream.country_code,
            platform: newStream.platform,
          });
        } else if (payload.eventType === 'UPDATE') {
          setStreams(prev => prev.map(s => s.id === payload.new.id ? payload.new as StreamLocation : s));
        } else if (payload.eventType === 'DELETE') {
          setStreams(prev => prev.filter(s => s.id !== payload.old.id));
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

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
        // Deseleccionar stream
        return prev.filter(id => id !== streamId);
      } else {
        if (prev.length >= maxStreams) {
          // Reemplazar el último stream por el nuevo (más intuitivo)
          return [...prev.slice(0, -1), streamId];
        }
        // Agregar stream si hay espacio
        return [...prev, streamId];
      }
    });
  };

  const activeStreams = streams.filter(stream =>
    selectedStreams.includes(stream.id)
  ).slice(0, maxStreams);

  const filteredStreams = streams
    .filter(stream => stream.status !== 'inactive') // Only show active and warning streams
    .filter(stream =>
      stream.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stream.country.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const getGridClass = () => {
    switch (layoutMode) {
      case "single": return "grid-cols-1";
      case "dual": return "grid-cols-1 lg:grid-cols-2";
      case "quad": return "grid-cols-1 md:grid-cols-2";
      case "hex": return "grid-cols-1 md:grid-cols-2 xl:grid-cols-3";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Toast Notifications Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: '',
          duration: 5000,
          style: {
            background: 'transparent',
            boxShadow: 'none',
          },
        }}
      />
      
      <div className="min-h-screen bg-slate-950 flex overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && !isTheaterMode && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0 z-20"
          >
            {/* Sidebar Header */}
            <div className="p-4 border-b border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white">Streams</h2>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 transition-colors lg:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
            </div>

            {/* Stream List */}
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              <div className="p-2">
                {filteredStreams.map(stream => {
                  const isSelected = selectedStreams.includes(stream.id);
                  const timeUntil = getTimeUntil2026(stream.gmt_offset);
                  const hoursUntil = timeUntil / (1000 * 60 * 60);
                  const isLive = hoursUntil <= 24;
                  const zoneTime = getLocalTimeForZone(stream.gmt_offset);
                  const willReplace = !isSelected && selectedStreams.length >= maxStreams;
                  const willBeReplaced = isSelected && hoveredStreamId && selectedStreams.length >= maxStreams && selectedStreams[selectedStreams.length - 1] === stream.id;

                  return (
                    <motion.button
                      key={stream.id}
                      onClick={() => toggleStreamSelection(stream.id)}
                      onMouseEnter={() => willReplace && setHoveredStreamId(stream.id)}
                      onMouseLeave={() => setHoveredStreamId(null)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-3 mb-2 rounded-lg transition-all text-left group relative overflow-hidden ${
                        isSelected
                          ? willBeReplaced
                            ? "bg-red-500/20 border border-red-500/50 shadow-lg shadow-red-500/10"
                            : "bg-primary/20 border border-primary/50 shadow-lg shadow-primary/10"
                          : willReplace
                          ? "bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-500/50"
                          : "bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600"
                      }`}
                    >
                      {/* Replace indicator */}
                      {willReplace && (
                        <div className="absolute top-1 right-1 z-10">
                          <span className="px-1.5 py-0.5 bg-amber-500 text-white text-[9px] font-bold uppercase rounded shadow-lg">
                            Replace
                          </span>
                        </div>
                      )}
                      
                      {/* Will be replaced indicator */}
                      {willBeReplaced && (
                        <div className="absolute top-1 right-1 z-10">
                          <span className="px-1.5 py-0.5 bg-red-500 text-white text-[9px] font-bold uppercase rounded shadow-lg animate-pulse">
                            Will Remove
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={`/flags/1x1/${stream.country_code}.svg`}
                            alt={stream.country}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          {isLive && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-900 animate-pulse" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className={`font-semibold text-sm truncate ${isSelected ? "text-white" : "text-slate-200"}`}>
                              {stream.city}
                            </h3>
                            {isLive && (
                              <span className="px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold uppercase rounded">
                                Live
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-400 truncate">{stream.country}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-xs text-slate-500">
                              {zoneTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                            {stream.status === 'warning' && stream.deactivate_at && (
                              <StreamCountdownCompact deactivateAt={stream.deactivate_at} />
                            )}
                          </div>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition-transform ${
                          isSelected 
                            ? willBeReplaced
                              ? "text-red-500 rotate-90"
                              : "text-primary rotate-90" 
                            : willReplace
                            ? "text-amber-500 group-hover:translate-x-1"
                            : "text-slate-600 group-hover:translate-x-1"
                        }`} />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Selected Count */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/80 backdrop-blur">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-400">Selected</span>
                <span className="font-bold text-white">
                  {selectedStreams.length} / {maxStreams}
                </span>
              </div>
              {selectedStreams.length >= maxStreams && (
                <p className="text-xs text-amber-400/80 mt-2 leading-relaxed">
                  💡 Click another stream to replace the current one
                </p>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Bar */}
        {!isTheaterMode && (
          <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-4">
              {!isSidebarOpen && (
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              )}
              <div>
                <h1 className="text-xl font-bold text-white">Multi-Stream Viewer</h1>
                <p className="text-xs text-slate-400">Watch multiple New Year celebrations</p>
              </div>
            </div>

            {/* Layout Controls */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setLayoutMode("single")}
                  className={`p-2 rounded transition-all ${
                    layoutMode === "single"
                      ? "bg-primary text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                  title="Single View"
                >
                  <Square className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode("dual")}
                  className={`p-2 rounded transition-all ${
                    layoutMode === "dual"
                      ? "bg-primary text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                  title="Dual View"
                >
                  <Grid2x2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode("quad")}
                  className={`p-2 rounded transition-all ${
                    layoutMode === "quad"
                      ? "bg-primary text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                  title="Quad View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode("hex")}
                  className={`p-2 rounded transition-all ${
                    layoutMode === "hex"
                      ? "bg-primary text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700"
                  }`}
                  title="6-Stream View"
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => setIsTheaterMode(true)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Theater Mode"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
          </header>
        )}

        {/* Stream Grid */}
        <main className={`flex-1 overflow-y-auto ${isTheaterMode ? "bg-black" : "bg-slate-950 p-6"}`}>
          <AnimatePresence mode="wait">
            {activeStreams.length > 0 ? (
              <motion.div
                key="streams"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`grid ${getGridClass()} gap-4 ${isTheaterMode ? "h-full" : ""}`}
              >
                {activeStreams.map((stream) => (
                  <StreamPlayer
                    key={stream.id}
                    stream={stream}
                    embedUrl={stream.embed_url || ""}
                    getLocalTimeForZone={getLocalTimeForZone}
                    getTimeUntil2026={getTimeUntil2026}
                    isTheaterMode={isTheaterMode}
                    onRemove={() => toggleStreamSelection(stream.id)}
                    onExitTheater={() => setIsTheaterMode(false)}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
                  <Play className="w-10 h-10 text-slate-600" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No streams selected</h3>
                <p className="text-slate-400 max-w-md">
                  Choose streams from the sidebar to start watching multiple New Year celebrations
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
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
  onExitTheater,
}: {
  stream: StreamLocation;
  embedUrl: string;
  getLocalTimeForZone: (offset: number) => Date;
  getTimeUntil2026: (offset: number) => number;
  isTheaterMode: boolean;
  onRemove: () => void;
  onExitTheater: () => void;
}) {
  const youtubePlayerRef = useRef<any>(null);
  const reactPlayerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(50);
  const [showControls, setShowControls] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const zoneTime = getLocalTimeForZone(stream.gmt_offset);
  const timeUntil = getTimeUntil2026(stream.gmt_offset);
  const hoursUntil = timeUntil / (1000 * 60 * 60);
  const isLive = hoursUntil <= 24;

  // Detect if URL is YouTube
  const isYouTube = embedUrl.includes('youtube.com') || embedUrl.includes('youtu.be');
  
  // Extract YouTube video ID
  const getYouTubeVideoId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/i,
    ];
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) return match[1];
    }
    return null;
  };

  const youtubeVideoId = isYouTube ? getYouTubeVideoId(embedUrl) : null;

  // Handle mute toggle with native YouTube API
  const handleMuteToggle = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    
    if (isYouTube && youtubePlayerRef.current) {
      // Use native YouTube API
      try {
        if (newMutedState) {
          youtubePlayerRef.current.mute();
        } else {
          youtubePlayerRef.current.unMute();
          youtubePlayerRef.current.setVolume(volume);
        }
      } catch (error) {
        // YouTube API error ignored
      }
    } else if (reactPlayerRef.current) {
      // For non-YouTube players
      try {
        const internalPlayer = reactPlayerRef.current.getInternalPlayer();
        if (internalPlayer && typeof internalPlayer.mute === 'function') {
          if (newMutedState) {
            internalPlayer.mute();
          } else {
            internalPlayer.unMute();
          }
        }
      } catch (error) {
        // Player API error ignored
      }
    }
  };

  // Handle volume change
  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    
    if (isYouTube && youtubePlayerRef.current) {
      try {
        youtubePlayerRef.current.setVolume(newVolume);
        // Unmute if volume is increased from 0
        if (newVolume > 0 && isMuted) {
          youtubePlayerRef.current.unMute();
          setIsMuted(false);
        } else if (newVolume === 0 && !isMuted) {
          youtubePlayerRef.current.mute();
          setIsMuted(true);
        }
      } catch (error) {
        console.error('YouTube volume error:', error);
      }
    }
  };

  // Store YouTube player ref when ready
  useEffect(() => {
    if (isYouTube && youtubePlayerRef.current) {
      // Initialize muted state
      try {
        if (isMuted) {
          youtubePlayerRef.current.mute();
        } else {
          youtubePlayerRef.current.unMute();
          youtubePlayerRef.current.setVolume(volume);
        }
      } catch (error) {
        // YouTube setup error ignored
      }
    }
  }, [isReady, isYouTube]);

  // Timeout to prevent infinite loading
  useEffect(() => {
    if (!embedUrl) {
      setIsLoading(false);
      return;
    }

    // Set a timeout to show error if loading takes too long
    const timeout = setTimeout(() => {
      if (isLoading && !isReady && !hasError) {
        setIsLoading(false);
        setHasError(true);
        setErrorMessage('Stream loading timeout. Please try again.');
      }
    }, 15000); // 15 seconds timeout

    return () => clearTimeout(timeout);
  }, [embedUrl, isLoading, isReady, hasError]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
      className={`relative group ${isTheaterMode ? "h-full" : "bg-slate-900 rounded-xl overflow-hidden border border-slate-800"}`}
    >
      {/* Stream Video */}
      <div className={`relative ${isTheaterMode ? "h-full" : "aspect-video"} bg-black`}>
        {/* Loading Spinner */}
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-10">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white font-medium">Loading stream...</p>
              <p className="text-slate-400 text-sm mt-1">{stream.city}</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-950/50 to-slate-900 backdrop-blur-sm z-10">
            <div className="text-center max-w-md px-4">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-8 h-8 text-red-500" />
              </div>
              <p className="text-white font-bold text-lg mb-2">Stream Error</p>
              <p className="text-slate-300 text-sm mb-4">{errorMessage}</p>
              <button
                onClick={() => {
                  setHasError(false);
                  setIsLoading(true);
                  setErrorMessage("");
                  // Force re-render
                  setIsReady(false);
                  setTimeout(() => setIsReady(true), 100);
                }}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {embedUrl ? (
          stream.platform === 'iframe' ? (
            <iframe
              className="w-full h-full"
              src={embedUrl}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : isYouTube && youtubeVideoId ? (
            <YouTubePlayer
              ref={youtubePlayerRef}
              videoId={youtubeVideoId}
              width="100%"
              height="100%"
              onReady={(player: any) => {
                youtubePlayerRef.current = player;
                setIsReady(true);
              }}
              onError={(e: any) => console.error("YouTube Player Error:", e)}
              className="w-full h-full"
            />
          ) : (
            <div className="w-full h-full">
              {/* @ts-ignore */}
              <ReactPlayer
                ref={reactPlayerRef}
                url={embedUrl}
                width="100%"
                height="100%"
                playing={isReady}
                muted={isMuted}
                volume={isMuted ? 0 : volume / 100}
                controls={true}
                playsinline={true}
                onReady={() => {
                  setIsReady(true);
                  setIsLoading(false);
                  setHasError(false);
                }}
                onError={(e: any) => {
                  setIsLoading(false);
                  setHasError(true);
                  setErrorMessage(typeof e === 'string' ? e : e?.message || 'Stream unavailable');
                }}
                onBuffer={() => setIsLoading(true)}
                onBufferEnd={() => setIsLoading(false)}
                // @ts-ignore
                config={{
                  vimeo: {
                    // @ts-ignore - playerOptions is valid but not in type definition
                    playerOptions: {
                      muted: isMuted,
                      autopause: false,
                    },
                  },
                  file: {
                    forceHLS: embedUrl.endsWith('.m3u8'),
                    hlsOptions: {
                      debug: false,
                      enableWorker: true,
                      lowLatencyMode: true,
                      backBufferLength: 90,
                      maxBufferLength: 30,
                      maxMaxBufferLength: 600,
                      maxBufferSize: 60 * 1000 * 1000,
                      maxBufferHole: 0.5,
                      highBufferWatchdogPeriod: 2,
                      nudgeOffset: 0.1,
                      nudgeMaxRetry: 3,
                      maxFragLookUpTolerance: 0.25,
                      liveSyncDurationCount: 3,
                      liveMaxLatencyDurationCount: 10,
                      liveDurationInfinity: false,
                      manifestLoadingTimeOut: 10000,
                      manifestLoadingMaxRetry: 3,
                      manifestLoadingRetryDelay: 1000,
                      levelLoadingTimeOut: 10000,
                      levelLoadingMaxRetry: 4,
                      levelLoadingRetryDelay: 1000,
                      fragLoadingTimeOut: 20000,
                      fragLoadingMaxRetry: 6,
                      fragLoadingRetryDelay: 1000,
                      startFragPrefetch: true,
                    },
                    attributes: {
                      muted: isMuted,
                      crossOrigin: 'anonymous',
                      preload: 'auto',
                    },
                  },
                }}
              />
            </div>
          )
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
            <div className="text-center">
              <Clock className="w-16 h-16 text-slate-600 mb-4 mx-auto" />
              <p className="text-slate-400 text-lg font-medium">Stream Coming Soon</p>
              <p className="text-slate-500 text-sm mt-2">Available closer to New Year</p>
            </div>
          </div>
        )}

        {/* Overlay Controls */}
        <AnimatePresence>
          {(showControls || isTheaterMode) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none"
            >
              {/* Top Bar */}
              <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between pointer-events-auto">
                <div className="flex items-center gap-3 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                  <img
                    src={`/flags/1x1/${stream.country_code}.svg`}
                    alt={stream.country}
                    className="w-8 h-8 rounded-md"
                  />
                  <div>
                    <h3 className="font-bold text-white text-sm">{stream.city}</h3>
                    <p className="text-xs text-slate-300">{stream.country}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isTheaterMode && (
                    <button
                      onClick={onExitTheater}
                      className="p-2 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-lg text-white transition-all border border-white/10"
                      title="Exit Theater Mode"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                      </svg>
                    </button>
                  )}
                  <button
                    onClick={onRemove}
                    className="p-2 bg-red-500/80 hover:bg-red-500 backdrop-blur-sm rounded-lg text-white transition-all"
                    title="Remove Stream"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-auto">
                <div className="flex items-end justify-between">
                  <div className="flex items-center gap-3">
                    {/* Volume Controls */}
                    <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/10">
                      {/* Mute Toggle */}
                      <button
                        onClick={handleMuteToggle}
                        className="p-1.5 hover:bg-white/10 rounded transition-all"
                        title={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
                      </button>

                      {/* Volume Slider */}
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={isMuted ? 0 : volume}
                          onChange={(e) => handleVolumeChange(Number(e.target.value))}
                          className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer
                            [&::-webkit-slider-thumb]:appearance-none
                            [&::-webkit-slider-thumb]:w-3
                            [&::-webkit-slider-thumb]:h-3
                            [&::-webkit-slider-thumb]:rounded-full
                            [&::-webkit-slider-thumb]:bg-white
                            [&::-webkit-slider-thumb]:cursor-pointer
                            [&::-webkit-slider-thumb]:shadow-lg
                            [&::-webkit-slider-thumb]:transition-all
                            [&::-webkit-slider-thumb]:hover:scale-110
                            [&::-moz-range-thumb]:w-3
                            [&::-moz-range-thumb]:h-3
                            [&::-moz-range-thumb]:rounded-full
                            [&::-moz-range-thumb]:bg-white
                            [&::-moz-range-thumb]:border-0
                            [&::-moz-range-thumb]:cursor-pointer
                            [&::-moz-range-thumb]:shadow-lg
                            [&::-moz-range-thumb]:transition-all
                            [&::-moz-range-thumb]:hover:scale-110"
                          style={{
                            background: `linear-gradient(to right, white ${isMuted ? 0 : volume}%, rgba(255,255,255,0.2) ${isMuted ? 0 : volume}%)`,
                          }}
                        />
                        <span className="text-xs text-white font-medium min-w-[2rem] text-center">
                          {isMuted ? 0 : volume}%
                        </span>
                      </div>
                    </div>

                    {/* Live Badge */}
                    {isLive && (
                      <div className="flex items-center gap-2 px-3 py-2 bg-red-500 rounded-lg shadow-lg">
                        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        <span className="text-xs font-bold text-white uppercase tracking-wider">Live</span>
                      </div>
                    )}
                    
                    {/* Stream Warning Countdown */}
                    {stream.status === 'warning' && stream.deactivate_at && (
                      <StreamCountdown 
                        deactivateAt={stream.deactivate_at}
                        onExpire={() => {
                          // Stream expired - it will be removed via realtime update
                        }}
                      />
                    )}
                  </div>

                  {/* Time Info */}
                  <div className="bg-black/40 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10">
                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <p className="text-xs text-slate-400">Local Time</p>
                        <p className="font-bold text-white">
                          {zoneTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <div className="w-px h-8 bg-white/20" />
                      <div>
                        <p className="text-xs text-slate-400">Until 2026</p>
                        <p className="font-bold text-white">
                          {Math.floor(hoursUntil / 24)}d {Math.floor(hoursUntil % 24)}h
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
