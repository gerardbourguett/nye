import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bell, BellOff, Check, X, Star } from "lucide-react";
import { useNotifications } from "~/hooks/use-notifications";
import { Card, CardContent } from "~/components/ui/card";
import timezones from "~/lib/timezone.json";

interface TimezoneCity {
  city: string;
  country: string;
  countryCode: string;
  timezone: string;
  offset: number;
}

// Popular cities for notifications
const POPULAR_CITIES: TimezoneCity[] = [
  { city: "Auckland", country: "New Zealand", countryCode: "nz", timezone: "Pacific/Auckland", offset: 13 },
  { city: "Sydney", country: "Australia", countryCode: "au", timezone: "Australia/Sydney", offset: 11 },
  { city: "Tokyo", country: "Japan", countryCode: "jp", timezone: "Asia/Tokyo", offset: 9 },
  { city: "Dubai", country: "UAE", countryCode: "ae", timezone: "Asia/Dubai", offset: 4 },
  { city: "Moscow", country: "Russia", countryCode: "ru", timezone: "Europe/Moscow", offset: 3 },
  { city: "Athens", country: "Greece", countryCode: "gr", timezone: "Europe/Athens", offset: 2 },
  { city: "London", country: "UK", countryCode: "gb", timezone: "Europe/London", offset: 0 },
  { city: "New York", country: "USA", countryCode: "us", timezone: "America/New_York", offset: -5 },
  { city: "Santiago", country: "Chile", countryCode: "cl", timezone: "America/Santiago", offset: -3 },
  { city: "Los Angeles", country: "USA", countryCode: "us", timezone: "America/Los_Angeles", offset: -8 },
];

const STORAGE_KEY = "nye-favorite-cities";
const NOTIFIED_KEY = "nye-notified-cities-2026";

export function TimezoneNotifications() {
  const [isOpen, setIsOpen] = useState(false);
  const [favoriteCities, setFavoriteCities] = useState<string[]>([]);
  const [notifiedCities, setNotifiedCities] = useState<Set<string>>(new Set());
  const { permission, isSupported, requestPermission, sendNotification } = useNotifications();
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load favorite cities from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setFavoriteCities(JSON.parse(saved));
        } catch (e) {
          console.error("Error loading favorite cities:", e);
        }
      }

      const notified = localStorage.getItem(NOTIFIED_KEY);
      if (notified) {
        try {
          setNotifiedCities(new Set(JSON.parse(notified)));
        } catch (e) {
          console.error("Error loading notified cities:", e);
        }
      }
    }
  }, []);

  // Save favorite cities to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteCities));
    }
  }, [favoriteCities]);

  const toggleFavoriteCity = useCallback((timezone: string) => {
    setFavoriteCities((prev) => {
      if (prev.includes(timezone)) {
        return prev.filter((tz) => tz !== timezone);
      } else {
        return [...prev, timezone];
      }
    });
  }, []);

  const checkAndNotify = useCallback(() => {
    if (permission !== "granted" || favoriteCities.length === 0) {
      return;
    }

    const now = new Date();
    const currentYear = now.getFullYear();

    favoriteCities.forEach((timezone) => {
      const city = POPULAR_CITIES.find((c) => c.timezone === timezone);
      if (!city) return;

      // Calculate local time for this timezone
      const offsetMs = city.offset * 60 * 60 * 1000;
      const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
      const localTime = new Date(utcTime + offsetMs);

      const nextYear = localTime.getFullYear() + 1;
      const midnight = new Date(Date.UTC(currentYear, 11, 31, 24 - city.offset, 0, 0));
      const timeUntilMidnight = midnight.getTime() - now.getTime();
      const minutesUntil = Math.floor(timeUntilMidnight / 1000 / 60);

      // Notify 10 minutes before midnight
      if (minutesUntil <= 10 && minutesUntil >= 9 && !notifiedCities.has(timezone)) {
        sendNotification({
          title: `🎉 ${city.city} is celebrating soon!`,
          body: `${city.city}, ${city.country} will enter ${nextYear} in ${minutesUntil} minutes!`,
          icon: `/flags/1x1/${city.countryCode}.svg`,
          tag: `nye-${timezone}`,
          requireInteraction: false,
        });

        setNotifiedCities((prev) => {
          const newSet = new Set(prev);
          newSet.add(timezone);
          localStorage.setItem(NOTIFIED_KEY, JSON.stringify([...newSet]));
          return newSet;
        });
      }
    });
  }, [permission, favoriteCities, notifiedCities, sendNotification]);

  // Set up interval to check for notifications
  useEffect(() => {
    if (permission === "granted" && favoriteCities.length > 0) {
      // Check immediately
      checkAndNotify();

      // Then check every minute
      checkIntervalRef.current = setInterval(checkAndNotify, 60000);

      return () => {
        if (checkIntervalRef.current) {
          clearInterval(checkIntervalRef.current);
        }
      };
    }
  }, [permission, favoriteCities, checkAndNotify]);

  const handleEnableNotifications = async () => {
    const result = await requestPermission();
    if (result === "granted") {
      // Add a default city if none selected
      if (favoriteCities.length === 0) {
        setFavoriteCities([POPULAR_CITIES[0].timezone]);
      }
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="fixed bottom-20 right-4 sm:right-6 z-40">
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
            permission === "granted"
              ? "bg-primary dark:bg-accent text-white dark:text-slate-900 glow-orange"
              : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }
        `}
        aria-label="Notification settings"
      >
        {permission === "granted" ? (
          <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
        ) : (
          <BellOff className="w-5 h-5 sm:w-6 sm:h-6" />
        )}
        {favoriteCities.length > 0 && permission === "granted" && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent dark:bg-primary rounded-full text-xs font-bold flex items-center justify-center">
            {favoriteCities.length}
          </span>
        )}
      </motion.button>

      {/* Settings Panel */}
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
                      🔔 Notifications
                    </h3>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Permission Status */}
                  {permission !== "granted" && (
                    <div className="mb-4 sm:mb-6 p-3 sm:p-4 glass-orange-vivid rounded-lg">
                      <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                        Get notified when your favorite cities celebrate New Year!
                      </p>
                      <button
                        onClick={handleEnableNotifications}
                        className="w-full py-2 px-4 bg-primary dark:bg-accent text-white dark:text-slate-900 rounded-lg font-medium hover:opacity-90 transition-opacity"
                      >
                        Enable Notifications
                      </button>
                    </div>
                  )}

                  {/* City List */}
                  <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                    <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      Select Cities ({favoriteCities.length}/10)
                    </p>
                    {POPULAR_CITIES.map((city) => {
                      const isFavorite = favoriteCities.includes(city.timezone);
                      return (
                        <motion.button
                          key={city.timezone}
                          onClick={() => toggleFavoriteCity(city.timezone)}
                          disabled={!isFavorite && favoriteCities.length >= 10}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          className={`
                            w-full flex items-center gap-3 p-3 rounded-lg
                            transition-all duration-200
                            ${
                              isFavorite
                                ? "bg-primary/10 dark:bg-accent/10 border-2 border-primary dark:border-accent"
                                : "bg-slate-100 dark:bg-slate-800 border-2 border-transparent hover:border-slate-300 dark:hover:border-slate-600"
                            }
                            disabled:opacity-50 disabled:cursor-not-allowed
                          `}
                        >
                          <div className="flex-shrink-0 w-6 h-6 rounded-full overflow-hidden">
                            <img
                              src={`/flags/1x1/${city.countryCode}.svg`}
                              alt={city.country}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                              {city.city}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {city.country} • UTC{city.offset >= 0 ? "+" : ""}
                              {city.offset}
                            </p>
                          </div>
                          {isFavorite && (
                            <Star className="w-5 h-5 text-primary dark:text-accent fill-current" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Footer Info */}
                  {permission === "granted" && favoriteCities.length > 0 && (
                    <div className="mt-4 p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        You'll be notified 10 minutes before each city enters 2026
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
