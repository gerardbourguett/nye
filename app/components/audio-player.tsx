import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, Play, Pause, Volume2, VolumeX, SkipForward, SkipBack, X } from "lucide-react";
import { useAudio, type Track } from "~/hooks/use-audio";
import { Card, CardContent } from "~/components/ui/card";

// New Year Celebration Playlist
// NOTE: These are example URLs. Replace with actual music files or streaming URLs
const PLAYLIST: Track[] = [
  {
    id: "1",
    title: "Auld Lang Syne",
    artist: "Traditional",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: 347,
  },
  {
    id: "2",
    title: "Celebration",
    artist: "Kool & The Gang",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: 256,
  },
  {
    id: "3",
    title: "Happy New Year",
    artist: "ABBA",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: 284,
  },
  {
    id: "4",
    title: "New Year's Day",
    artist: "U2",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: 336,
  },
];

const STORAGE_KEY = "nye-audio-settings";

interface AudioSettings {
  volume: number;
  lastTrackId: string;
  isEnabled: boolean;
}

export function AudioPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isEnabled, setIsEnabled] = useState(false);

  const currentTrack = PLAYLIST[currentTrackIndex];

  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    togglePlay,
    changeVolume,
    toggleMute,
    changeTrack,
  } = useAudio(currentTrack, {
    volume: 0.3,
    loop: false,
    autoplay: false,
  });

  // Load settings from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const settings: AudioSettings = JSON.parse(saved);
          setIsEnabled(settings.isEnabled);
          changeVolume(settings.volume);
          const trackIndex = PLAYLIST.findIndex((t) => t.id === settings.lastTrackId);
          if (trackIndex >= 0) {
            setCurrentTrackIndex(trackIndex);
          }
        } catch (e) {
          console.error("Error loading audio settings:", e);
        }
      }
    }
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const settings: AudioSettings = {
        volume,
        lastTrackId: currentTrack.id,
        isEnabled,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    }
  }, [volume, currentTrack.id, isEnabled]);

  // Handle track change
  useEffect(() => {
    changeTrack(currentTrack);
  }, [currentTrackIndex, changeTrack]);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
  };

  const previousTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const toggleAudio = () => {
    if (isEnabled) {
      setIsEnabled(false);
      // Audio will be paused by the player
    } else {
      setIsEnabled(true);
      // Audio will start playing if user clicks play
    }
  };

  return (
    <div className="fixed bottom-36 right-4 sm:right-6 z-40">
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg
          flex items-center justify-center
          transition-all duration-300
          ${
            isPlaying
              ? "bg-primary dark:bg-accent text-white dark:text-slate-900 glow-orange animate-pulse"
              : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }
        `}
        aria-label="Music player"
      >
        <Music className="w-5 h-5 sm:w-6 sm:h-6" />
      </motion.button>

      {/* Player Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] sm:w-96 z-40"
            >
              <Card className="glass-orange shadow-2xl">
                <CardContent className="p-4 sm:p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                      🎵 Music Player
                    </h3>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Current Track Info */}
                  <div className="mb-4 sm:mb-6 p-4 glass-orange-vivid rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-primary/20 dark:bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Music className="w-6 h-6 text-primary dark:text-accent" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {currentTrack.title}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                          {currentTrack.artist}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <input
                      type="range"
                      min="0"
                      max={duration || 100}
                      value={currentTime}
                      onChange={(e) => {
                        // Note: seek functionality is available in the hook but not used here
                        // to keep the example simple
                      }}
                      className="w-full h-1 bg-slate-300 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary dark:accent-accent"
                    />
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={previousTrack}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                    >
                      <SkipBack className="w-5 h-5" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={togglePlay}
                      className="p-4 bg-primary dark:bg-accent text-white dark:text-slate-900 rounded-full shadow-lg glow-orange"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6" fill="currentColor" />
                      ) : (
                        <Play className="w-6 h-6" fill="currentColor" />
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={nextTrack}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                    >
                      <SkipForward className="w-5 h-5" />
                    </motion.button>
                  </div>

                  {/* Volume Control */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={toggleMute}
                      className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={(e) => changeVolume(parseFloat(e.target.value))}
                      className="flex-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary dark:accent-accent"
                    />
                    <span className="text-xs text-slate-600 dark:text-slate-400 w-10 text-right">
                      {Math.round(volume * 100)}%
                    </span>
                  </div>

                  {/* Playlist */}
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                      Playlist ({PLAYLIST.length} songs)
                    </p>
                    <div className="space-y-1 max-h-40 overflow-y-auto">
                      {PLAYLIST.map((track, index) => (
                        <button
                          key={track.id}
                          onClick={() => setCurrentTrackIndex(index)}
                          className={`
                            w-full text-left p-2 rounded-lg transition-colors text-sm
                            ${
                              currentTrackIndex === index
                                ? "bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent"
                                : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                            }
                          `}
                        >
                          <p className="font-medium truncate">{track.title}</p>
                          <p className="text-xs opacity-70 truncate">{track.artist}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mt-4 p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Enjoy festive music while you countdown to 2026!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
