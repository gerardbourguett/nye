import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";

interface YouTubePlayerProps {
  videoId: string;
  width?: string;
  height?: string;
  onReady?: (player: any) => void;
  onError?: (error: any) => void;
  className?: string;
}

// Extend Window interface to include YT
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const YouTubePlayer = forwardRef<any, YouTubePlayerProps>(({
  videoId,
  width = "100%",
  height = "100%",
  onReady,
  onError,
  className = "",
}, ref) => {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAPIReady, setIsAPIReady] = useState(false);
  const [isBrowser, setIsBrowser] = useState(false);

  // Check if we're in the browser
  useEffect(() => {
    setIsBrowser(typeof window !== 'undefined');
  }, []);

  // Expose player methods via ref
  useImperativeHandle(ref, () => ({
    mute: () => playerRef.current?.mute(),
    unMute: () => playerRef.current?.unMute(),
    isMuted: () => playerRef.current?.isMuted() || false,
    setVolume: (volume: number) => playerRef.current?.setVolume(volume),
    getVolume: () => playerRef.current?.getVolume() || 50,
    playVideo: () => playerRef.current?.playVideo(),
    pauseVideo: () => playerRef.current?.pauseVideo(),
  }));

  // Load YouTube IFrame API
  useEffect(() => {
    if (!isBrowser) return;

    // Check if API is already loaded
    if (window.YT && window.YT.Player) {
      setIsAPIReady(true);
      return;
    }

    // Check if script is already being loaded
    const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (existingScript) {
      // Script is loading, wait for callback
      window.onYouTubeIframeAPIReady = () => {
        setIsAPIReady(true);
      };
      return;
    }

    // Load the API script
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName("script")[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    // Set up the callback
    window.onYouTubeIframeAPIReady = () => {
      setIsAPIReady(true);
    };
  }, [isBrowser]);

  // Create player when API is ready
  useEffect(() => {
    if (!isBrowser || !isAPIReady || !containerRef.current || !videoId) return;

    // Destroy existing player
    if (playerRef.current) {
      try {
        playerRef.current.destroy();
      } catch (e) {
        console.log("Error destroying player:", e);
      }
    }

    // Create new player
    try {
      playerRef.current = new window.YT.Player(containerRef.current, {
        width,
        height,
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          enablejsapi: 1,
        },
        events: {
          onReady: (event: any) => {
            console.log("YouTube player ready");
            if (onReady) {
              onReady(playerRef.current);
            }
          },
          onError: (event: any) => {
            console.error("YouTube player error:", event.data);
            if (onError) onError(event.data);
          },
        },
      });
    } catch (error) {
      console.error("Error creating YouTube player:", error);
      if (onError) onError(error);
    }

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          console.log("Error in cleanup:", e);
        }
      }
    };
  }, [isBrowser, isAPIReady, videoId, width, height]);

  // Don't render anything on server
  if (!isBrowser) {
    return <div className={className} style={{ width, height, backgroundColor: '#000' }} />;
  }

  return <div ref={containerRef} className={className} />;
});

YouTubePlayer.displayName = "YouTubePlayer";

export default YouTubePlayer;
