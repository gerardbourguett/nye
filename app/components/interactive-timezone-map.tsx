import { useEffect, useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Menu, MapPin } from "lucide-react";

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
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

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
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12 sm:mb-16 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Interactive Map
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-24 h-px bg-slate-900 dark:bg-white mx-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm tracking-widest uppercase text-slate-500 dark:text-slate-400"
          >
            Select timezones to highlight
          </motion.p>
        </motion.div>

        {/* Main Content: Sidebar + Map */}
        <div className="relative flex gap-6">
          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden fixed top-24 left-4 z-50 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle sidebar"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Sidebar */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.aside
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed lg:sticky top-24 left-0 h-[calc(100vh-8rem)] lg:h-auto w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden z-40 lg:z-0"
              >
                <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-medium text-slate-900 dark:text-white">
                      Time Zones
                    </h2>
                    {selectedTimezones.size > 0 && (
                      <button
                        onClick={clearAll}
                        className="text-xs text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-medium transition-colors"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedTimezones.size === 0
                      ? "No zones selected"
                      : `${selectedTimezones.size} zone${selectedTimezones.size > 1 ? "s" : ""} selected`}
                  </p>
                </div>

                {/* Scrollable List */}
                <div className="overflow-y-auto h-[calc(100%-5rem)] p-4 space-y-2">
                  {timezonesList.map((tz, index) => {
                    const isSelected = selectedTimezones.has(tz.offset);
                    const colorIndex = Array.from(selectedTimezones).indexOf(tz.offset);
                    const color = colorIndex !== -1 ? TIMEZONE_COLORS[colorIndex % TIMEZONE_COLORS.length] : null;

                    return (
                      <motion.button
                        key={tz.offset}
                        onClick={() => toggleTimezone(tz.offset)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left ${
                          isSelected
                            ? "border-slate-400 dark:border-slate-600 bg-slate-50 dark:bg-slate-800"
                            : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                        }`}
                      >
                        <div className="flex-shrink-0">
                          <div
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                              isSelected
                                ? "bg-sky-500 border-sky-500"
                                : "border-slate-300 dark:border-slate-600"
                            }`}
                          >
                            {isSelected && (
                              <svg
                                className="w-3 h-3 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={3}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900 dark:text-white text-sm">
                              {formatOffset(tz.offset)}
                            </span>
                            {color && (
                              <div
                                className="w-3 h-3 rounded-full border border-slate-300 dark:border-slate-600"
                                style={{ backgroundColor: color.bg }}
                              />
                            )}
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {tz.zoneCount} region{tz.zoneCount !== 1 ? "s" : ""}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-1 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xl p-4"
            id="timezone-map-container"
          >
            {selectedTimezones.size === 0 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-xl">
                  <MapPin size={48} className="mx-auto mb-4 text-slate-400" />
                  <p className="text-slate-600 dark:text-slate-400 text-lg font-light">
                    Select time zones from the sidebar
                  </p>
                  <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">
                    to highlight regions on the map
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
        </div>

        {/* Selected Legend */}
        {selectedTimezones.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 p-6 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800"
          >
            <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-4">
              Selected Time Zones
            </h3>
            <div className="flex flex-wrap gap-3">
              {Array.from(selectedTimezones).map((offset, index) => {
                const color = TIMEZONE_COLORS[index % TIMEZONE_COLORS.length];
                const tz = timezonesList.find((t) => t.offset === offset);

                return (
                  <div
                    key={offset}
                    className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: color.bg, border: `1px solid ${color.border}` }}
                    />
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {formatOffset(offset)}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      ({tz?.zoneCount} regions)
                    </span>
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
