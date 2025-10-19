import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import NumberFlow from "@number-flow/react";
import timezoneData from "~/lib/timezone.json";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface Timezone {
  countryCode: string;
  countryName: string;
  zoneName: string;
  gmtOffset: number;
  timestamp: number;
}

export default function RoadComponent() {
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

  const zones = timezoneData.zones as Timezone[];

  // Agrupar zonas por offset
  const groupedZones = zones.reduce((acc, zone) => {
    const offset = zone.gmtOffset;
    if (!acc[offset]) {
      acc[offset] = [];
    }
    acc[offset].push(zone);
    return acc;
  }, {} as Record<number, Timezone[]>);

  // Calcular cuánto falta para 2026 en cada offset
  const getTimeUntil2026 = (gmtOffset: number): number => {
    const zoneTime = getLocalTimeForZone(gmtOffset);
    const nextYear = new Date(zoneTime.getFullYear() + 1, 0, 1, 0, 0, 0);
    return nextYear.getTime() - zoneTime.getTime();
  };

  // Formatear tiempo hasta año nuevo
  const formatTimeUntil = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds };
  };

  // Ordenar grupos por tiempo hasta 2026 (los más cercanos primero)
  const sortedOffsets = Object.keys(groupedZones)
    .map(Number)
    .sort((a, b) => getTimeUntil2026(a) - getTimeUntil2026(b));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl">
        {/* Minimal Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-16 sm:mb-20 md:mb-24 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-slate-900 dark:text-white mb-6"
          >
            2026
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-8"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400"
          >
            Across Time Zones
          </motion.p>
        </motion.div>

        {/* Time Zones List - Vertical, Clean */}
        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {sortedOffsets.map((offset, index) => {
            const zonesInGroup = groupedZones[offset];
            const timeUntil = getTimeUntil2026(offset);
            const isNewYearSoon = timeUntil < 24 * 60 * 60 * 1000;
            const countdown = formatTimeUntil(timeUntil);
            const timeComponents = getTimeComponents(offset);

            return (
              <MinimalZoneCard
                key={offset}
                offset={offset}
                zones={zonesInGroup}
                zonesCount={zonesInGroup.length}
                isNewYearSoon={isNewYearSoon}
                countdown={countdown}
                timeComponents={timeComponents}
                getFormattedOffset={getFormattedOffset}
                getFlagUrl={getFlagUrl}
                index={index}
              />
            );
          })}
        </div>

        {/* Minimal Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-32 text-xs tracking-wider text-slate-400 dark:text-slate-600"
        >
          <div className="w-12 h-px bg-slate-300 dark:bg-slate-700 mx-auto mb-4" />
          <p>LIVE</p>
        </motion.div>
      </div>
    </div>
  );
}

// Componente de tarjeta minimalista con scroll horizontal
function MinimalZoneCard({
  offset,
  zones,
  zonesCount,
  isNewYearSoon,
  countdown,
  timeComponents,
  getFormattedOffset,
  getFlagUrl,
  index,
}: {
  offset: number;
  zones: Timezone[];
  zonesCount: number;
  isNewYearSoon: boolean;
  countdown: { days: number; hours: number; minutes: number; seconds: number };
  timeComponents: { hours: number; minutes: number; seconds: number };
  getFormattedOffset: (offset: number) => string;
  getFlagUrl: (code: string) => string;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position
  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll);
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, []);

  // GSAP smooth scroll
  const scrollTo = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const scrollAmount = 400;
    const targetScroll =
      direction === "left"
        ? container.scrollLeft - scrollAmount
        : container.scrollLeft + scrollAmount;

    gsap.to(container, {
      scrollLeft: targetScroll,
      duration: 0.8,
      ease: "power3.out",
      onUpdate: checkScroll,
    });
  };

  // GSAP subtle hover on main card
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
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="relative group"
    >
      {/* Divider Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-900 dark:group-hover:bg-slate-300 transition-colors duration-700" />

      <div className="pl-6 sm:pl-8 md:pl-12 pr-2 sm:pr-4 py-4 sm:py-6 md:py-8">
        {/* Offset & Zone Count */}
        <div className="flex items-baseline justify-between mb-6 sm:mb-7 md:mb-8">
          <div>
            <h2 className="text-xs sm:text-sm font-light tracking-widest uppercase text-slate-500 dark:text-slate-400 mb-2">
              {getFormattedOffset(offset)}
            </h2>
            <p className="text-xs text-slate-400 dark:text-slate-600">
              {zonesCount} {zonesCount === 1 ? "zone" : "zones"}
            </p>
          </div>
        </div>

        {/* Giant Time Display */}
        <div className="mb-6 sm:mb-7 md:mb-8">
          <div className="flex items-baseline gap-1 sm:gap-2 font-light tabular-nums">
            <NumberFlow
              value={timeComponents.hours}
              format={{ minimumIntegerDigits: 2 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-slate-900 dark:text-white"
            />
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-slate-300 dark:text-slate-700 animate-pulse">
              :
            </span>
            <NumberFlow
              value={timeComponents.minutes}
              format={{ minimumIntegerDigits: 2 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-slate-900 dark:text-white"
            />
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-slate-300 dark:text-slate-700 animate-pulse">
              :
            </span>
            <NumberFlow
              value={timeComponents.seconds}
              format={{ minimumIntegerDigits: 2 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-slate-900 dark:text-white"
            />
          </div>
        </div>

        {/* Horizontal Scrollable Zones */}
        <div className="relative mb-6">
          {/* Navigation Buttons */}
          {canScrollLeft && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => scrollTo("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} className="text-slate-600 dark:text-slate-400" />
            </motion.button>
          )}

          {canScrollRight && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => scrollTo("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} className="text-slate-600 dark:text-slate-400" />
            </motion.button>
          )}

          {/* Scrollable Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {zones.map((zone, zoneIndex) => (
              <ZoneItem
                key={`${zone.zoneName}-${zoneIndex}`}
                zone={zone}
                getFlagUrl={getFlagUrl}
                index={zoneIndex}
              />
            ))}
          </div>

          {/* Gradient fade on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white dark:from-slate-950 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white dark:from-slate-950 to-transparent pointer-events-none" />
        </div>

        {/* Countdown - Ultra minimal */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs tracking-wider">
          <div>
            <NumberFlow
              value={countdown.days}
              className="text-xl sm:text-2xl font-light text-slate-600 dark:text-slate-400 block mb-1"
            />
            <span className="text-slate-400 dark:text-slate-600 uppercase">Days</span>
          </div>
          <div>
            <NumberFlow
              value={countdown.hours}
              format={{ minimumIntegerDigits: 2 }}
              className="text-xl sm:text-2xl font-light text-slate-600 dark:text-slate-400 block mb-1"
            />
            <span className="text-slate-400 dark:text-slate-600 uppercase">Hours</span>
          </div>
          <div>
            <NumberFlow
              value={countdown.minutes}
              format={{ minimumIntegerDigits: 2 }}
              className="text-xl sm:text-2xl font-light text-slate-600 dark:text-slate-400 block mb-1"
            />
            <span className="text-slate-400 dark:text-slate-600 uppercase">Min</span>
          </div>

          {isNewYearSoon && (
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="ml-auto"
            >
              <div className="w-2 h-2 rounded-full bg-slate-900 dark:bg-white" />
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Individual Zone Item Component
function ZoneItem({
  zone,
  getFlagUrl,
  index,
}: {
  zone: Timezone;
  getFlagUrl: (code: string) => string;
  index: number;
}) {
  const itemRef = useRef<HTMLDivElement>(null);

  // GSAP hover animation
  useGSAP(() => {
    if (!itemRef.current) return;

    const handleMouseEnter = () => {
      gsap.to(itemRef.current, {
        y: -4,
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(itemRef.current, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.inOut",
      });
    };

    itemRef.current.addEventListener("mouseenter", handleMouseEnter);
    itemRef.current.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (itemRef.current) {
        itemRef.current.removeEventListener("mouseenter", handleMouseEnter);
        itemRef.current.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="flex-shrink-0 w-48 cursor-pointer"
    >
      <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 hover:border-slate-400 dark:hover:border-slate-600 transition-colors">
        {/* Flag & Country */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 flex-shrink-0">
            <img
              src={getFlagUrl(zone.countryCode)}
              alt={zone.countryName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-light text-slate-900 dark:text-white truncate">
              {zone.countryName}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-600 truncate">
              {zone.zoneName.split("/").pop()}
            </p>
          </div>
        </div>

        {/* Country Code */}
        <div className="bg-slate-100 dark:bg-slate-900 rounded px-2 py-1 text-center">
          <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-light tracking-widest">
            {zone.countryCode}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
