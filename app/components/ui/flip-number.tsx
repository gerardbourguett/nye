import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";

interface FlipNumberProps {
  value: number;
  className?: string;
}

export function FlipNumber({ value, className = "" }: FlipNumberProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (value !== prevValue.current) {
      setIsFlipping(true);
      // Delay para sincronizar con la animación
      setTimeout(() => {
        setDisplayValue(value);
        prevValue.current = value;
      }, 300); // Mitad de la animación (600ms total)

      setTimeout(() => {
        setIsFlipping(false);
      }, 600);
    }
  }, [value]);

  const formattedValue = value.toString().padStart(2, "0");
  const digits = formattedValue.split("");

  return (
    <div className="flex gap-2">
      {digits.map((digit, index) => (
        <FlipDigit
          key={`${index}-${digit}`}
          digit={digit}
          isFlipping={isFlipping}
          className={className}
        />
      ))}
    </div>
  );
}

interface FlipDigitProps {
  digit: string;
  isFlipping: boolean;
  className?: string;
}

function FlipDigit({ digit, isFlipping, className = "" }: FlipDigitProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
      }}
    >
      <div className="relative w-full h-full">
        {/* Card Container */}
        <motion.div
          className="relative w-full h-full"
          style={{
            transformStyle: "preserve-3d",
          }}
          animate={{
            rotateX: isFlipping ? -180 : 0,
          }}
          transition={{
            duration: 0.6,
            ease: [0.4, 0.0, 0.2, 1],
          }}
        >
          {/* Front Face - Top Half */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="w-full h-full glass-orange-vivid shadow-xl flex items-center justify-center border-b border-primary/20 dark:border-accent/20">
              <span className={`text-gradient-orange font-bold font-mono tabular-nums translate-y-1/4 leading-none ${className}`}>
                {digit}
              </span>
            </div>
          </div>

          {/* Front Face - Bottom Half */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
            style={{
              clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="w-full h-full glass-orange-vivid shadow-xl flex items-center justify-center border-t border-primary/20 dark:border-accent/20">
              <span className={`text-gradient-orange font-bold font-mono tabular-nums -translate-y-1/4 leading-none ${className}`}>
                {digit}
              </span>
            </div>
          </div>

          {/* Back Face - Top Half (rotated) */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
              transform: "rotateX(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="w-full h-full glass-orange-vivid shadow-xl flex items-center justify-center border-b border-primary/20 dark:border-accent/20">
              <span className={`text-gradient-orange font-bold font-mono tabular-nums translate-y-1/4 leading-none ${className}`}>
                {digit}
              </span>
            </div>
          </div>

          {/* Back Face - Bottom Half (rotated) */}
          <div
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
            style={{
              clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
              transform: "rotateX(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="w-full h-full glass-orange-vivid shadow-xl flex items-center justify-center border-t border-primary/20 dark:border-accent/20">
              <span className={`text-gradient-orange font-bold font-mono tabular-nums -translate-y-1/4 leading-none ${className}`}>
                {digit}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center line highlight */}
        <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
