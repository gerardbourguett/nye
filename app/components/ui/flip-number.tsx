import { motion } from "motion/react";

interface FlipNumberProps {
  value: number;
}

export function FlipNumber({ value }: FlipNumberProps) {
  const formattedValue = value.toString().padStart(2, "0");
  const digits = formattedValue.split("");

  return (
    <div className="flex gap-1">
      {digits.map((digit, index) => (
        <DigitalDigit key={`${index}-${digit}`} digit={digit} />
      ))}
    </div>
  );
}

interface DigitalDigitProps {
  digit: string;
}

function DigitalDigit({ digit }: DigitalDigitProps) {
  return (
    <div className="relative bg-slate-900/95 dark:bg-slate-950/95 rounded-lg p-2 sm:p-3 md:p-4 shadow-2xl border border-slate-800 dark:border-slate-900">
      <motion.div
        key={digit}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-mono tabular-nums"
        style={{
          color: "#ff6b35",
          textShadow: `
            0 0 10px rgba(255, 107, 53, 0.8),
            0 0 20px rgba(255, 107, 53, 0.6),
            0 0 30px rgba(255, 107, 53, 0.4),
            0 0 40px rgba(255, 107, 53, 0.2)
          `,
          filter: "brightness(1.2)",
        }}
      >
        {digit}
      </motion.div>
      {/* LED glow effect */}
      <div
        className="absolute inset-0 rounded-lg pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 107, 53, 0.15) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
