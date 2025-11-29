import { useEffect, useRef } from "react";
import toast from "react-hot-toast";

interface StreamNotification {
  id: string;
  city: string;
  country: string;
  country_code: string;
  platform: string;
}

export function useStreamNotifications() {
  const hasRequestedPermission = useRef(false);

  // Request browser notification permission
  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined') return false;
    
    if ('Notification' in window && Notification.permission === 'default') {
      try {
        const permission = await Notification.requestPermission();
        return permission === 'granted';
      } catch (error) {
        console.log('Notification permission error:', error);
        return false;
      }
    }
    return Notification.permission === 'granted';
  };

  // Show browser notification
  const showBrowserNotification = (stream: StreamNotification) => {
    if (typeof window === 'undefined') return;
    
    if ('Notification' in window && Notification.permission === 'granted') {
      const notification = new Notification('🎉 Nueva Transmisión Disponible', {
        body: `${stream.city}, ${stream.country} ahora está en vivo!`,
        icon: `/flags/1x1/${stream.country_code}.svg`,
        badge: '/favicon.ico',
        tag: stream.id,
        requireInteraction: false,
        silent: false,
      });

      // Auto close after 5 seconds
      setTimeout(() => notification.close(), 5000);

      // Optional: Handle click to focus window
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
    }
  };

  // Show toast notification with custom styling
  const showToastNotification = (stream: StreamNotification) => {
    const platformEmoji = {
      youtube: '📺',
      twitch: '🎮',
      vimeo: '🎬',
      hls: '📡',
      iframe: '🌐',
    }[stream.platform] || '🎥';

    toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? 'animate-enter' : 'animate-leave'
          } max-w-md w-full bg-gradient-to-r from-sky-600 to-blue-600 shadow-xl rounded-xl pointer-events-auto flex items-center gap-3 p-4 border border-sky-400/30`}
        >
          {/* Flag */}
          <div className="flex-shrink-0">
            <img
              src={`/flags/1x1/${stream.country_code}.svg`}
              alt={stream.country}
              className="w-12 h-12 rounded-full border-2 border-white/30 shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">{platformEmoji}</span>
              <p className="text-sm font-bold text-white">
                Nueva Transmisión
              </p>
            </div>
            <p className="text-white font-semibold truncate">
              {stream.city}, {stream.country}
            </p>
            <p className="text-sky-100 text-xs">
              Haz click para ver el stream
            </p>
          </div>

          {/* Close button */}
          <button
            onClick={() => toast.dismiss(t.id)}
            className="flex-shrink-0 p-1.5 rounded-lg hover:bg-white/20 transition-colors"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      ),
      {
        duration: 5000,
        position: 'top-right',
      }
    );
  };

  // Notify about new stream
  const notifyNewStream = async (stream: StreamNotification) => {
    // Show toast notification (always)
    showToastNotification(stream);

    // Show browser notification if permitted
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        showBrowserNotification(stream);
      } else if (!hasRequestedPermission.current) {
        hasRequestedPermission.current = true;
        const granted = await requestNotificationPermission();
        if (granted) {
          showBrowserNotification(stream);
        }
      }
    }
  };

  // Request permission on mount (optional)
  useEffect(() => {
    // Uncomment to auto-request permission on first visit
    // requestNotificationPermission();
  }, []);

  return {
    notifyNewStream,
    requestNotificationPermission,
  };
}
