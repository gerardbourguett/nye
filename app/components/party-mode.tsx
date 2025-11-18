import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, ZapOff } from "lucide-react";
import confetti from "canvas-confetti";

const STORAGE_KEY = "nye-party-mode";

export function PartyMode() {
  const [isPartyMode, setIsPartyMode] = useState(false);
  const [confettiInterval, setConfettiInterval] = useState<NodeJS.Timeout | null>(null);

  // Load party mode setting from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "true") {
        setIsPartyMode(true);
      }
    }
  }, []);

  // Save party mode setting to localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, isPartyMode.toString());
    }
  }, [isPartyMode]);

  // Start/stop party effects
  useEffect(() => {
    if (isPartyMode) {
      startPartyEffects();
    } else {
      stopPartyEffects();
    }

    return () => {
      stopPartyEffects();
    };
  }, [isPartyMode]);

  const startPartyEffects = () => {
    // Continuous confetti bursts
    const interval = setInterval(() => {
      const colors = ["#f97316", "#fb923c", "#fdba74", "#fed7aa"];

      confetti({
        particleCount: 15,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });

      confetti({
        particleCount: 15,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });
    }, 3000);

    setConfettiInterval(interval);
  };

  const stopPartyEffects = () => {
    if (confettiInterval) {
      clearInterval(confettiInterval);
      setConfettiInterval(null);
    }
  };

  const togglePartyMode = () => {
    setIsPartyMode(!isPartyMode);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-4 right-4 sm:right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePartyMode}
          className={`
            w-12 h-12 sm:w-14 sm:h-14 rounded-full shadow-lg
            flex items-center justify-center
            transition-all duration-300
            ${
              isPartyMode
                ? "bg-primary dark:bg-accent text-white dark:text-slate-900 glow-orange animate-pulse"
                : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }
          `}
          aria-label="Party Mode"
        >
          {isPartyMode ? (
            <Zap className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" />
          ) : (
            <ZapOff className="w-5 h-5 sm:w-6 sm:h-6" />
          )}
        </motion.button>
      </div>

      {/* Party Effects Overlay */}
      <AnimatePresence>
        {isPartyMode && (
          <>
            {/* Animated Background Particles */}
            <div className="fixed inset-0 pointer-events-none z-[5]">
              {[...Array(20)].map((_, i) => (
                <ParticleEffect key={i} delay={i * 0.2} />
              ))}
            </div>

            {/* Pulsing Border */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="fixed inset-0 pointer-events-none z-[5]"
              style={{
                boxShadow: "inset 0 0 100px rgba(249, 115, 22, 0.5)",
              }}
            />

            {/* Color Flash Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.1, 0],
                backgroundColor: [
                  "rgba(249, 115, 22, 0)",
                  "rgba(249, 115, 22, 0.1)",
                  "rgba(251, 146, 60, 0.1)",
                  "rgba(249, 115, 22, 0)",
                ],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 4, repeat: Infinity }}
              className="fixed inset-0 pointer-events-none z-[5]"
            />
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Individual particle effect component
function ParticleEffect({ delay }: { delay: number }) {
  const randomX = Math.random() * 100;
  const randomDuration = 3 + Math.random() * 4;
  const randomSize = 2 + Math.random() * 4;

  return (
    <motion.div
      initial={{ y: "100vh", x: `${randomX}vw`, opacity: 0 }}
      animate={{
        y: "-20vh",
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: randomDuration,
        delay: delay,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute"
      style={{
        width: randomSize,
        height: randomSize,
      }}
    >
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
        className="w-full h-full rounded-full bg-gradient-to-br from-primary to-accent opacity-70"
      />
    </motion.div>
  );
}
