import { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "motion/react";
import { 
  Play,
  Maximize2, 
  Radio, 
  Clock, 
  Search,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  RefreshCw,
  Globe
} from "lucide-react";
import { useSearchParams } from "react-router";
import supabase from "~/utils/supabase";
import { getTargetMidnightUTC } from "~/config/test-mode";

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

export default function StreamViewerV2() {
  const [streams, setStreams] = useState<StreamLocation[]>([]);
  const [selectedStream, setSelectedStream] = useState<StreamLocation | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [playerError, setPlayerError] = useState<string | null>(null);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [searchParams] = useSearchParams();
  const carouselRef = useRef<HTMLDivElement>(null);

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Read search from URL
  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

  // Fetch streams from Supabase
  useEffect(() => {
    const fetchStreams = async () => {
      setIsLoading(true);
      const { data, error } = await supabase.from('streams').select('*');
      
      if (!error && data) {
        setStreams(data as StreamLocation[]);
        
        // Auto-select first stream or matching search
        if (data.length > 0) {
          const searchFromUrl = searchParams.get('search');
          if (searchFromUrl) {
            const matched = data.find(s => 
              s.city.toLowerCase().includes(searchFromUrl.toLowerCase()) ||
              s.country.toLowerCase().includes(searchFromUrl.toLowerCase())
            );
            setSelectedStream(matched || data[0]);
          } else {
            setSelectedStream(data[0]);
          }
        }
      }
      setIsLoading(false);
    };

    fetchStreams();

    // Realtime subscription
    const subscription = supabase
      .channel('stream-viewer-v2')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'streams' }, (payload) => {
        if (payload.eventType === 'INSERT') {
          setStreams(prev => [...prev, payload.new as StreamLocation]);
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
  }, [searchParams]);

  // Filter and sort streams by timezone (earliest celebrations first)
  const filteredStreams = useMemo(() => {
    let result = streams;
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = streams.filter(s => 
        s.city.toLowerCase().includes(query) ||
        s.country.toLowerCase().includes(query)
      );
    }
    
    // Sort by gmt_offset descending (higher offset = celebrates first)
    return result.sort((a, b) => b.gmt_offset - a.gmt_offset);
  }, [streams, searchQuery]);

  // Convert video URLs to embed format
  const getEmbedUrl = (url: string | undefined): string | null => {
    if (!url) return null;
    
    // Already an embed URL
    if (url.includes('/embed/') || url.includes('player.twitch.tv')) {
      return url;
    }
    
    // YouTube - convert watch URLs to embed
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/live\/)([a-zA-Z0-9_-]+)/);
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&mute=1`;
    }
    
    // Twitch - convert channel URLs to embed
    const twitchChannelMatch = url.match(/twitch\.tv\/([a-zA-Z0-9_]+)$/);
    if (twitchChannelMatch) {
      return `https://player.twitch.tv/?channel=${twitchChannelMatch[1]}&parent=${window.location.hostname}`;
    }
    
    // Vimeo - convert to embed
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1`;
    }
    
    // Return original URL if no conversion needed
    return url;
  };

  // Calculate countdown for a stream
  const getCountdown = (stream: StreamLocation) => {
    // getTargetMidnightUTC returns a timestamp (number), not a Date
    // gmt_offset is in seconds, so convert to milliseconds
    const localMidnightTimestamp = getTargetMidnightUTC() - stream.gmt_offset * 1000;
    const diff = localMidnightTimestamp - currentTime.getTime();
    
    if (diff <= 0) return "🎉 Happy New Year!";
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Carousel scroll
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 300;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Handle stream selection
  const selectStream = (stream: StreamLocation) => {
    setSelectedStream(stream);
    setPlayerError(null);
    setIsPlayerReady(false);
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    const container = document.getElementById('stream-container');
    if (container) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        container.requestFullscreen();
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Radio className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold">NYE 2026 Live</h1>
            </div>
            <span className="hidden sm:flex items-center gap-1 px-2 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-medium">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              {streams.filter(s => s.status === 'active').length} LIVE
            </span>
          </div>
          
          {/* Search */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search streams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-slate-400">Loading streams...</p>
            </div>
          </div>
        ) : streams.length === 0 ? (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <Globe className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">No Streams Available</h2>
              <p className="text-slate-400">Check back soon for live New Year celebrations!</p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Main Player */}
            <div className="lg:col-span-3">
              <div 
                id="stream-container"
                className="relative bg-slate-900 rounded-xl overflow-hidden aspect-video"
              >
                {selectedStream ? (
                  <>
                    {/* Player */}
                    {getEmbedUrl(selectedStream.embed_url) ? (
                      <div className="w-full h-full">
                        <iframe
                          src={getEmbedUrl(selectedStream.embed_url) || ''}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                          allowFullScreen
                          onLoad={() => {
                            setIsPlayerReady(true);
                            setPlayerError(null);
                          }}
                          onError={() => {
                            setPlayerError("Unable to load stream. Please try another.");
                          }}
                        />
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                        <div className="text-center">
                          <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                          <p className="text-slate-400">Stream coming soon</p>
                        </div>
                      </div>
                    )}

                    {/* Loading overlay */}
                    {!isPlayerReady && getEmbedUrl(selectedStream.embed_url) && !playerError && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80">
                        <div className="text-center">
                          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                          <p className="text-slate-400">Loading stream...</p>
                        </div>
                      </div>
                    )}

                    {/* Error overlay */}
                    {playerError && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90">
                        <div className="text-center">
                          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
                          <p className="text-red-400 mb-4">{playerError}</p>
                          <button
                            onClick={() => {
                              setPlayerError(null);
                              setIsPlayerReady(false);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 mx-auto"
                          >
                            <RefreshCw className="w-4 h-4" />
                            Retry
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Controls overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      {/* Stream info */}
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={`/flags/1x1/${selectedStream.country_code.toLowerCase()}.svg`}
                          alt={selectedStream.country}
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-white/20"
                        />
                        <div>
                          <h3 className="font-semibold">{selectedStream.city}</h3>
                          <p className="text-sm text-slate-300">{selectedStream.country}</p>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                          <Clock className="w-4 h-4 text-primary" />
                          <span className="font-mono text-lg">{getCountdown(selectedStream)}</span>
                        </div>
                      </div>
                      
                      {/* Control buttons */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1" />
                        <span className="flex items-center gap-1 px-2 py-1 bg-red-500 rounded text-xs font-medium">
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                          LIVE
                        </span>
                        <button
                          onClick={toggleFullscreen}
                          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                        >
                          <Maximize2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-slate-400">Select a stream to watch</p>
                  </div>
                )}
              </div>
            </div>

            {/* Stream List */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900 rounded-xl p-4">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  Available Streams
                </h2>
                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  {filteredStreams.map((stream) => (
                    <motion.button
                      key={stream.id}
                      onClick={() => selectStream(stream)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-3 rounded-lg text-left transition-colors ${
                        selectedStream?.id === stream.id
                          ? 'bg-primary/20 ring-1 ring-primary'
                          : 'bg-slate-800 hover:bg-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={`/flags/1x1/${stream.country_code.toLowerCase()}.svg`}
                          alt={stream.country}
                          className="w-8 h-8 rounded object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{stream.city}</p>
                          <p className="text-xs text-slate-400 truncate">{stream.country}</p>
                        </div>
                        {stream.status === 'active' && (
                          <span className="w-2 h-2 bg-green-500 rounded-full" />
                        )}
                      </div>
                    </motion.button>
                  ))}
                  
                  {filteredStreams.length === 0 && (
                    <p className="text-center text-slate-400 py-8">No streams found</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stream Carousel (shown when there are streams) */}
        {streams.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">All Streams</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => scrollCarousel('left')}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollCarousel('right')}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div 
              ref={carouselRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
            >
              {streams.map((stream) => (
                <motion.button
                  key={stream.id}
                  onClick={() => selectStream(stream)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-shrink-0 w-48 bg-slate-800 rounded-lg overflow-hidden group ${
                    selectedStream?.id === stream.id ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <div className="aspect-video bg-slate-700 relative">
                    <img
                      src={`/flags/4x3/${stream.country_code.toLowerCase()}.svg`}
                      alt={stream.country}
                      className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-10 h-10" />
                    </div>
                    {stream.status === 'active' && (
                      <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-red-500 rounded text-[10px] font-medium">
                        LIVE
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-medium truncate text-sm">{stream.city}</p>
                    <p className="text-xs text-slate-400 truncate">{stream.country}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
