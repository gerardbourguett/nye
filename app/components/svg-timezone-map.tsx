import { useEffect, useState, useMemo } from "react";
import { motion } from "motion/react";
import { ShareButtons } from "~/components/share-buttons";

export default function SvgTimezoneMap() {
  const [svgContent, setSvgContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Cargar el SVG
    fetch("/data/World_Time_Zones_Map.svg")
      .then((response) => response.text())
      .then((data) => {
        // Ajustar el viewBox para que el mapa se vea completo
        let modifiedSvg = data;

        // Asegurar que el SVG tenga el viewBox correcto
        modifiedSvg = modifiedSvg.replace(
          /width="[^"]*"\s+height="[^"]*"/,
          'width="100%" height="100%" viewBox="0 0 1789 970" preserveAspectRatio="xMidYMid meet"'
        );

        // Inyectar gradientes SVG justo después de la etiqueta <svg> - 2026 Orange Theme
        const gradients = `
          <defs>
            <!-- Gradiente para zonas que ya celebraron - Orange Theme -->
            <linearGradient id="celebratedGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#ea580c;stop-opacity:1" />
              <stop offset="50%" style="stop-color:#f97316;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#fb923c;stop-opacity:1" />
            </linearGradient>

            <!-- Gradiente naranja-blanco para zonas celebrando - Orange Theme -->
            <radialGradient id="celebratingGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
              <stop offset="40%" style="stop-color:#fed7aa;stop-opacity:1" />
              <stop offset="70%" style="stop-color:#fb923c;stop-opacity:1" />
              <stop offset="100%" style="stop-color:#f97316;stop-opacity:1" />
            </radialGradient>
          </defs>
        `;

        modifiedSvg = modifiedSvg.replace(
          /<svg([^>]*)>/,
          `<svg$1>${gradients}`
        );

        setSvgContent(modifiedSvg);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error loading SVG:", error);
        setIsLoading(false);
      });
  }, []);

  // Actualizar el tiempo cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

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
    "8": [
      "ru8",
      "mn8",
      "cn",
      "hk",
      "mo",
      "tw",
      "ph",
      "my",
      "bn",
      "sg",
      "id8",
      "ashmorecartier",
      "au8",
    ],
    "7": ["ru7", "mn7", "vn", "la", "kh", "th", "id7", "cx"],
    "6.5": ["mm", "cc"],
    "6": ["ru6", "kg", "bt", "bd", "io"],
    "5.75": ["np"],
    "5.5": ["in", "lk"],
    "5": ["ru5", "kz", "uz", "tm", "tj", "pk", "mv", "tf5", "hm"],
    "4.5": ["af"],
    "4": ["ru4", "ge", "am", "az", "ae", "om", "sc", "mu", "re", "tf4"],
    "3.5": ["ir"],
    "3": [
      "ru3",
      "by",
      "abkhazia",
      "southossetia",
      "ua3",
      "tr",
      "sy",
      "jo",
      "iq",
      "kw",
      "sa",
      "bh",
      "qa",
      "ye",
      "er",
      "et",
      "dj",
      "so",
      "somaliland",
      "ke",
      "ug",
      "tz",
      "km",
      "yt",
      "mg",
      "tf3",
      "za3",
    ],
    "2": [
      "fi",
      "ee",
      "lv",
      "lt",
      "ua2",
      "transnistria",
      "md",
      "ro",
      "bg",
      "gr",
      "cy",
      "northerncyprus",
      "akrotiridhekelia",
      "lb",
      "il",
      "ps",
      "eg",
      "ru2",
      "ly",
      "sd",
      "ss",
      "cd2",
      "rw",
      "bi",
      "zm",
      "zw",
      "mw",
      "mz",
      "na",
      "bw",
      "za2",
      "ls",
      "sz",
    ],
    "1": [
      "no",
      "se",
      "dk",
      "pl",
      "cz",
      "sk",
      "hu",
      "si",
      "hr",
      "ba",
      "rs",
      "me",
      "kosovo",
      "mk",
      "al",
      "de",
      "nl",
      "be",
      "lu",
      "ch",
      "li",
      "at",
      "it",
      "sm",
      "va",
      "mt",
      "fr",
      "mc",
      "ad",
      "es1",
      "gi",
      "tn",
      "dz",
      "ne",
      "ng",
      "bj",
      "td",
      "cm",
      "cf",
      "cd1",
      "cg",
      "ga",
      "gq",
      "ao",
    ],
    "0": [
      "fo",
      "gb",
      "im",
      "gg",
      "je",
      "ie",
      "pt0",
      "es0",
      "ma",
      "eh",
      "gl0",
      "is",
      "mr",
      "ml",
      "sn",
      "gm",
      "gw",
      "gn",
      "sl",
      "lr",
      "ci",
      "bf",
      "gh",
      "tg",
      "st",
      "sh",
    ],
    "-1": ["pt-1", "cv"],
    "-2": ["gl-2", "br-2", "gs"],
    "-3": ["pm", "gf", "sr", "br-3", "py", "uy", "ar", "cl-3", "fk"],
    "-3.5": ["ca-330"],
    "-4": [
      "gl-4",
      "ca-4",
      "ca-4n",
      "bm",
      "bo",
      "br-4",
      "cl-4",
      "gy",
      "ve",
      "tt",
      "vg",
      "vi",
      "pr",
      "do",
      "ai",
      "mf",
      "sx",
      "bl",
      "ag",
      "kn",
      "ms",
      "gp",
      "dm",
      "mq",
      "lc",
      "vc",
      "gd",
      "bb",
      "bq",
      "cw",
      "aw",
    ],
    "-5": [
      "ca-5",
      "ca-5n",
      "us-5",
      "bs",
      "cu",
      "ht",
      "jm",
      "ky",
      "tc",
      "um-5",
      "mx-5",
      "pa",
      "co",
      "ec",
      "ec-5",
      "pe",
      "br-5",
    ],
    "-6": [
      "ca-6",
      "ca-6n",
      "us-6",
      "mx",
      "mx-6",
      "mx-6b",
      "bz",
      "gt",
      "sv",
      "hn",
      "ni",
      "cr",
      "ec-6",
      "cl-6",
    ],
    "-7": ["ca-7", "ca-7n", "us-7", "us-7n", "mx-7", "mx-7b"],
    "-8": ["ca-8", "ca-8n", "us-8", "us-8n", "mx-8"],
    "-9": ["us-9", "us-9n"],
    "-9.5": ["w-930"],
    "-10": ["us-10", "pf"],
    "-11": ["as", "nu", "um-11"],
    "-12": [],
  };

  // Calcular qué zonas horarias deben pintarse según la hora actual
  const timezoneStates = useMemo(() => {
    const now = currentTime;

    // Función para determinar el estado de una zona horaria
    const getZoneStatus = (
      offset: number
    ): "celebrated" | "celebrating" | "waiting" => {
      // Calcular cuando es medianoche del 21 oct 2025 en UTC para esta zona
      // Si offset es +5, su medianoche local del 21 oct es 21 oct 00:00 +5 = 20 oct 19:00 UTC
      // Fórmula: medianoche_utc = medianoche_local - offset
      const midnightUTC =
        Date.UTC(2026, 0, 1, 0, 0, 0) - offset * 60 * 60 * 1000;

      // Diferencia entre ahora y la medianoche de esa zona (en milisegundos)
      const diff = now.getTime() - midnightUTC;
      const diffMin = diff / (1000 * 60);

      // Debug para UTC+1 (Europa)
      if (offset === 1) {
        console.log(
          `DEBUG UTC+1: midnight=${new Date(
            midnightUTC
          ).toISOString()}, diff=${diffMin.toFixed(1)}min`
        );
      }

      // Ventana de "celebrando": 30 minutos antes y 30 minutos después de medianoche
      const thirtyMinutes = 30 * 60 * 1000;

      if (diff >= thirtyMinutes) {
        // Ya pasó medianoche (más de 30 minutos después)
        return "celebrated";
      } else if (diff >= -thirtyMinutes && diff < thirtyMinutes) {
        // Está en la ventana de medianoche (-30min a +30min)
        return "celebrating";
      } else {
        // Aún no llega (más de 30 minutos antes)
        return "waiting";
      }
    };

    const states: {
      celebrated: string[];
      celebrating: string[];
      waiting: string[];
    } = {
      celebrated: [],
      celebrating: [],
      waiting: [],
    };

    // Clasificar todas las clases según su estado
    Object.entries(offsetToClasses).forEach(([offsetStr, classes]) => {
      const offset = parseFloat(offsetStr);
      const status = getZoneStatus(offset);
      states[status].push(...classes);

      // Debug para offsets importantes
      if (offset === 1 || offset === 0 || offset === -3) {
        console.log(
          `DEBUG UTC${
            offset >= 0 ? "+" : ""
          }${offset}: status=${status}, classes=${classes
            .slice(0, 3)
            .join(",")}`
        );
      }
    });

    console.log("DEBUG States:", {
      celebrated: states.celebrated.length,
      celebrating: states.celebrating.length,
      waiting: states.waiting.length,
    });

    return states;
  }, [currentTime]);

  // Generar CSS dinámico basado en el estado actual
  const dynamicCSS = useMemo(() => {
    // Función para generar selectores incluyendo variantes con " c"
    const generateSelectors = (classes: string[]) => {
      return classes
        .flatMap((c) => [
          `#timezone-map-container .${c}`,
          `#timezone-map-container .${c}.c`,
        ])
        .join(",\n            ");
    };

    const celebratedSelectors = generateSelectors(timezoneStates.celebrated);
    const celebratingSelectors = generateSelectors(timezoneStates.celebrating);
    const waitingSelectors = generateSelectors(timezoneStates.waiting);

    return `
      /* Zonas que ya pasaron medianoche - AZUL BRILLANTE con sombra */
      ${celebratedSelectors} {
        fill: url(#celebratedGradient) !important;
        filter: drop-shadow(0 0 4px rgba(59, 130, 246, 0.5));
        transition: all 0.8s ease-in-out;
      }

      /* Zonas en medianoche ahora - DEGRADADO AZUL-BLANCO con animación */
      ${celebratingSelectors} {
        fill: url(#celebratingGradient) !important;
        filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
        animation: pulse 2s ease-in-out infinite;
        transition: all 0.8s ease-in-out;
      }

      /* Zonas esperando - SEMI-TRANSPARENTE con tinte oscuro */
      ${waitingSelectors} {
        fill: rgba(71, 85, 105, 0.2) !important;
        transition: all 0.8s ease-in-out;
      }

      @keyframes pulse {
        0%, 100% {
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
        }
        50% {
          filter: drop-shadow(0 0 16px rgba(255, 255, 255, 1));
        }
      }
    `;
  }, [timezoneStates]);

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
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-16 sm:mb-20 md:mb-24 text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-tight text-slate-900 dark:text-white mb-6"
          >
            New Year Wave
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
            Watch the world celebrate
          </motion.p>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center gap-8 mb-12 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-primary" />
            <span className="text-slate-700 dark:text-slate-300">
              Pasó medianoche
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-white border border-slate-300" />
            <span className="text-slate-700 dark:text-slate-300">
              A 1h de medianoche
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-slate-300" />
            <span className="text-slate-700 dark:text-slate-300">
              Esperando
            </span>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="w-full bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl p-4"
          id="timezone-map-container"
        >
          <style>{`
            /* Aislar estilos solo para el contenedor del mapa */
            /* Override SVG styles with our timezone colors */
            /* CSS dinámico basado en hora actual */
            ${dynamicCSS}

            /* === Reglas fijas === */
            /* Mantener estilos de bordes originales */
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

            /* Ajustar el SVG al contenedor */
            #timezone-map-container svg {
              width: 100%;
              height: auto;
              display: block;
            }

            #timezone-map-container #svg3262 {
              width: 100%;
              height: auto;
              max-width: 100%;
            }
          `}</style>

          <div
            dangerouslySetInnerHTML={{ __html: svgContent }}
            className="w-full flex items-center justify-center"
          />
        </motion.div>

        {/* Info Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-center mt-12 text-slate-500 dark:text-slate-400"
        >
          <p className="text-sm tracking-wider">
            Hora actual UTC: {currentTime.toUTCString()}
          </p>
        </motion.div>

        {/* Share Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="flex justify-center mt-12"
        >
          <ShareButtons
            title="Watch the New Year Wave travel across the world!"
            description="See the New Year celebration wave moving in real-time across all time zones. Join us at Nye.Today to witness this amazing global phenomenon!"
            hashtags={["2026Live", "NewYearWave", "GlobalCelebration"]}
            iconSize={48}
          />
        </motion.div>
      </div>
    </div>
  );
}
