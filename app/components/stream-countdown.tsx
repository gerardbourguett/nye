import { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StreamCountdownProps {
  deactivateAt: string;
  onExpire?: () => void;
}

export default function StreamCountdown({ deactivateAt, onExpire }: StreamCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const expireTime = new Date(deactivateAt).getTime();
      const difference = expireTime - now;
      return Math.max(0, Math.floor(difference / 1000)); // seconds
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      if (remaining === 0 && onExpire) {
        onExpire();
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [deactivateAt, onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  // Different urgency levels
  const isUrgent = timeLeft <= 60; // Less than 1 minute
  const isCritical = timeLeft <= 30; // Less than 30 seconds

  return (
    <AnimatePresence>
      {timeLeft > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
            isCritical
              ? 'bg-red-500 text-white animate-pulse'
              : isUrgent
              ? 'bg-orange-500 text-white'
              : 'bg-amber-500 text-white'
          }`}
        >
          {isCritical ? (
            <AlertTriangle className="w-3 h-3 animate-bounce" />
          ) : (
            <Clock className="w-3 h-3" />
          )}
          <span className="tabular-nums">
            {minutes}:{seconds.toString().padStart(2, '0')}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Compact version for sidebar
export function StreamCountdownCompact({ deactivateAt }: { deactivateAt: string }) {
  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const expireTime = new Date(deactivateAt).getTime();
      const difference = expireTime - now;
      return Math.max(0, Math.floor(difference / 1000));
    };

    setTimeLeft(calculateTimeLeft());

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [deactivateAt]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isCritical = timeLeft <= 30;

  if (timeLeft === 0) return null;

  return (
    <span
      className={`text-[10px] font-mono font-bold tabular-nums ${
        isCritical ? 'text-red-400 animate-pulse' : 'text-amber-400'
      }`}
    >
      -{minutes}:{seconds.toString().padStart(2, '0')}
    </span>
  );
}
