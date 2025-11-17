import { useEffect, useState, useMemo, useCallback } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";

// Paleta de colores para distinguir husos horarios seleccionados
const TIMEZONE_COLORS = [
  { bg: "rgba(59, 130, 246, 0.7)", border: "#3b82f6", name: "Blue" },
  { bg: "rgba(16, 185, 129, 0.7)", border: "#10b981", name: "Green" },
  { bg: "rgba(245, 158, 11, 0.7)", border: "#f59e0b", name: "Amber" },
  { bg: "rgba(239, 68, 68, 0.7)", border: "#ef4444", name: "Red" },
  { bg: "rgba(168, 85, 247, 0.7)", border: "#a855f7", name: "Purple" },
  { bg: "rgba(236, 72, 153, 0.7)", border: "#ec4899", name: "Pink" },
  { bg: "rgba(6, 182, 212, 0.7)", border: "#06b6d4", name: "Cyan" },
  { bg: "rgba(251, 146, 60, 0.7)", border: "#fb923c", name: "Orange" },
  { bg: "rgba(132, 204, 22, 0.7)", border: "#84cc16", name: "Lime" },
  { bg: "rgba(249, 115, 22, 0.7)", border: "#f97316", name: "Deep Orange" },
];

// Mapeo de offsets UTC a clases CSS del SVG
const offsetToClasses: { [key: string]: string[] } = {
  "14": ["ki14"],
  "13": ["ki13", "tk", "ws", "to"],
  "12.75": ["nz1245"],
  "12": ["nz12", "ru12", "um12", "mh", "nr", "ki12", "tv", "wf", "fj"],
  "11": ["nf", "ru11", "fm11", "pg11", "sb", "vu", "nc", "coralsea11"],
  "10.5": ["au1030"],
  "10": ["au10", "ru10", "mp", "gu", "fm10", "pg10", "coralsea10", "au10n"],
  "9.5": ["au930", "au930n"],
  "9": ["ru9", "kp", "kr", "jp", "pw", "id9", "tl"],
  "8.75": ["au845"],
  "8": ["ru8", "mn8", "cn", "hk", "mo", "tw", "ph", "my", "bn", "sg", "id8", "ashmorecartier", "au8"],
  "7": ["ru7", "mn7", "vn", "la", "kh", "th", "id7", "cx"],
  "6.5": ["mm", "cc"],
  "6": ["ru6", "kg", "bt", "bd", "io"],
  "5.75": ["np"],
  "5.5": ["in", "lk"],
  "5": ["ru5", "kz", "uz", "tm", "tj", "pk", "mv", "tf5", "hm"],
  "4.5": ["af"],
  "4": ["ru4", "ge", "am", "az", "ae", "om", "sc", "mu", "re", "tf4"],
  "3.5": ["ir"],
  "3": ["ru3", "by", "abkhazia", "southossetia", "ua3", "tr", "sy", "jo", "iq", "kw", "sa", "bh", "qa", "ye", "er", "et", "dj", "so", "somaliland", "ke", "ug", "tz", "km", "yt", "mg", "tf3", "za3"],
  "2": ["fi", "ee", "lv", "lt", "ua2", "transnistria", "md", "ro", "bg", "gr", "cy", "northerncyprus", "akrotiridhekelia", "lb", "il", "ps", "eg", "ru2", "ly", "sd", "ss", "cd2", "rw", "bi", "zm", "zw", "mw", "mz", "na", "bw", "za2", "ls", "sz"],
  "1": ["no", "se", "dk", "pl", "cz", "sk", "hu", "si", "hr", "ba", "rs", "me", "kosovo", "mk", "al", "de", "nl", "be", "lu", "ch", "li", "at", "it", "sm", "va", "mt", "fr", "mc", "ad", "es1", "gi", "tn", "dz", "ne", "ng", "bj", "td", "cm", "cf", "cd1", "cg", "ga", "gq", "ao"],
  "0": ["fo", "gb", "im", "gg", "je", "ie", "pt0", "es0", "ma", "eh", "gl0", "is", "mr", "ml", "sn", "gm", "gw", "gn", "sl", "lr", "ci", "bf", "gh", "tg", "st", "sh"],
  "-1": ["pt-1", "cv"],
  "-2": ["gl-2", "br-2", "gs"],
  "-3": ["pm", "gf", "sr", "br-3", "py", "uy", "ar", "cl-3", "fk"],
  "-3.5": ["ca-330"],
  "-4": ["gl-4", "ca-4", "ca-4n", "bm", "bo", "br-4", "cl-4", "gy", "ve", "tt", "vg", "vi", "pr", "do", "ai", "mf", "sx", "bl", "ag", "kn", "ms", "gp", "dm", "mq", "lc", "vc", "gd", "bb", "bq", "cw", "aw"],
  "-5": ["ca-5", "ca-5n", "us-5", "bs", "cu", "ht", "jm", "ky", "tc", "um-5", "mx-5", "pa", "co", "ec", "ec-5", "pe", "br-5"],
  "-6": ["ca-6", "ca-6n", "us-6", "mx", "mx-6", "mx-6b", "bz", "gt", "sv", "hn", "ni", "cr", "ec-6", "cl-6"],
  "-7": ["ca-7", "ca-7n", "us-7", "us-7n", "mx-7", "mx-7b"],
  "-8": ["ca-8", "ca-8n", "us-8", "us-8n", "mx-8"],
  "-9": ["us-9", "us-9n"],
  "-9.5": ["w-930"],
  "-10": ["us-10", "pf"],
  "-11": ["as", "nu", "um-11"],
  "-12": [],
};

interface TimezoneInfo {
  offset: string;
  zoneCount: number;
  classes: string[];
}

export default function InteractiveTimezoneMap() {
  const [svgContent, setSvgContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTimezones, setSelectedTimezones] = useState<Set<string>>(new Set());

  // Cargar SVG
  useEffect(() => {
    fetch("/data/World_Time_Zones_Map.svg")
      .then((response) => response.text())
      .then((data) => {
        let modifiedSvg = data;
        modifiedSvg = modifiedSvg.replace(
          /width="[^"]*"\s+height="[^"]*"/,
          'width="100%" height="100%" viewBox="0 0 1789 970" preserveAspectRatio="xMidYMid meet"'
        );
        setSvgContent(modifiedSvg);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error loading SVG:", error);
        setIsLoading(false);
      });
  }, []);

  // Preparar lista de husos horarios ordenada
  const timezonesList = useMemo((): TimezoneInfo[] => {
    return Object.entries(offsetToClasses)
      .map(([offset, classes]) => ({
        offset,
        zoneCount: classes.length,
        classes,
      }))
      .sort((a, b) => parseFloat(b.offset) - parseFloat(a.offset));
  }, []);

  // Formatear offset para display
  const formatOffset = useCallback((offset: string): string => {
    const num = parseFloat(offset);
    const hours = Math.floor(Math.abs(num));
    const minutes = Math.round((Math.abs(num) % 1) * 60);
    const sign = num >= 0 ? "+" : "-";

    if (minutes === 0) {
      return `UTC${sign}${hours}`;
    }
    return `UTC${sign}${hours}:${minutes.toString().padStart(2, "0")}`;
  }, []);

  // Alternar selección de huso horario
  const toggleTimezone = useCallback((offset: string) => {
    setSelectedTimezones((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(offset)) {
        newSet.delete(offset);
      } else {
        newSet.add(offset);
      }
      return newSet;
    });
  }, []);

  // Limpiar todas las selecciones
  const clearAll = useCallback(() => {
    setSelectedTimezones(new Set());
  }, []);

  // Generar CSS dinámico basado en selecciones
  const dynamicCSS = useMemo(() => {
    if (selectedTimezones.size === 0) {
      return `
        #timezone-map-container .c,
        #timezone-map-container .z,
        #timezone-map-container .b,
        #timezone-map-container .s,
        #timezone-map-container .d,
        #timezone-map-container .l,
        #timezone-map-container .m,
        #timezone-map-container .p,
        #timezone-map-container .t {
          fill: none !important;
        }

        #timezone-map-container svg {
          width: 100%;
          height: auto;
          display: block;
        }
      `;
    }

    const selectedArray = Array.from(selectedTimezones);
    let css = "";

    selectedArray.forEach((offset, index) => {
      const classes = offsetToClasses[offset] || [];
      const color = TIMEZONE_COLORS[index % TIMEZONE_COLORS.length];

      const selectors = classes
        .flatMap((c) => [
          `#timezone-map-container .${c}`,
          `#timezone-map-container .${c}.c`,
        ])
        .join(",\n        ");

      if (selectors) {
        css += `
        ${selectors} {
          fill: ${color.bg} !important;
          stroke: ${color.border} !important;
          stroke-width: 0.5px;
          transition: all 0.3s ease-in-out;
        }

        ${selectors}:hover {
          fill: ${color.border} !important;
          filter: brightness(1.1);
        }
        `;
      }
    });

    css += `
      #timezone-map-container .c,
      #timezone-map-container .z,
      #timezone-map-container .b,
      #timezone-map-container .s,
      #timezone-map-container .d,
      #timezone-map-container .l,
      #timezone-map-container .m,
      #timezone-map-container .p,
      #timezone-map-container .t {
        fill: none !important;
      }

      #timezone-map-container svg {
        width: 100%;
        height: auto;
        display: block;
      }
    `;

    return css;
  }, [selectedTimezones]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
        <div className="text-slate-500 dark:text-slate-400">
          <p className="text-lg">Loading timezone map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Explore Timezones
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-4"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400"
          >
            Click to select • {selectedTimezones.size > 0 ? `${selectedTimezones.size} selected` : 'No zones selected'}
          </motion.p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl p-6 sm:p-8 mb-8 sm:mb-12"
          id="timezone-map-container"
        >
          {selectedTimezones.size === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="text-center p-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl">
                <div className="text-6xl mb-4">🌍</div>
                <p className="text-slate-700 dark:text-slate-300 text-lg font-medium mb-2">
                  Select timezones below
                </p>
                <p className="text-slate-500 dark:text-slate-500 text-sm">
                  Click any timezone to highlight regions on the map
                </p>
              </div>
            </div>
          )}

          <style>{dynamicCSS}</style>

          <div
            dangerouslySetInnerHTML={{ __html: svgContent }}
            className="w-full flex items-center justify-center"
          />
        </motion.div>

        {/* Timezone Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-light text-slate-900 dark:text-white mb-2">
                  Time Zones
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {selectedTimezones.size === 0
                    ? "Click any timezone to highlight on the map"
                    : `${selectedTimezones.size} timezone${selectedTimezones.size > 1 ? "s" : ""} selected`}
                </p>
              </div>
              {selectedTimezones.size > 0 && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  onClick={clearAll}
                  className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-medium text-sm transition-all shadow-lg hover:shadow-xl glow-orange"
                >
                  Clear All
                </motion.button>
              )}
            </div>
          </div>

          {/* Timezone Pills Grid */}
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap gap-3">
              {timezonesList.map((tz) => {
                const isSelected = selectedTimezones.has(tz.offset);
                const colorIndex = Array.from(selectedTimezones).indexOf(tz.offset);
                const color = colorIndex !== -1 ? TIMEZONE_COLORS[colorIndex % TIMEZONE_COLORS.length] : null;

                return (
                  <motion.button
                    key={tz.offset}
                    onClick={() => toggleTimezone(tz.offset)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative px-6 py-3 rounded-full font-medium text-sm transition-all ${
                      isSelected
                        ? "gradient-orange-glow text-white shadow-lg glow-orange"
                        : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary/40 dark:hover:border-accent/40 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {color && (
                        <div
                          className="w-3 h-3 rounded-full ring-2 ring-white"
                          style={{ backgroundColor: color.border }}
                        />
                      )}
                      <span className="font-semibold">{formatOffset(tz.offset)}</span>
                      <span className={`text-xs ${isSelected ? "text-white/80" : "text-slate-500 dark:text-slate-400"}`}>
                        ({tz.zoneCount})
                      </span>
                      {isSelected && (
                        <X size={14} className="ml-1 opacity-70 group-hover:opacity-100" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Selected Legend (only show if selections exist) */}
        {selectedTimezones.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 p-6 sm:p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg"
          >
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4">
              Color Legend
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {Array.from(selectedTimezones).map((offset, index) => {
                const color = TIMEZONE_COLORS[index % TIMEZONE_COLORS.length];
                const tz = timezonesList.find((t) => t.offset === offset);

                return (
                  <div
                    key={offset}
                    className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <div
                      className="w-6 h-6 rounded-lg flex-shrink-0 shadow-sm"
                      style={{
                        backgroundColor: color.bg,
                        border: `2px solid ${color.border}`
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {formatOffset(offset)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {tz?.zoneCount} regions
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
