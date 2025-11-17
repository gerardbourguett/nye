import { useCallback, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export function useConfetti() {
  const confettiRef = useRef<confetti.CreateTypes | null>(null);

  useEffect(() => {
    // Create confetti instance
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    document.body.appendChild(canvas);

    confettiRef.current = confetti.create(canvas, {
      resize: true,
      useWorker: true,
    });

    return () => {
      if (canvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  // 2026 Orange Theme Colors
  const orangeColors = [
    "#f97316", // orange-500
    "#fb923c", // orange-400
    "#fdba74", // orange-300
    "#fed7aa", // orange-200
    "#ea580c", // orange-600
    "#f59e0b", // amber-500
    "#fbbf24", // amber-400
    "#fcd34d", // amber-300
  ];

  const fireConfetti = useCallback(() => {
    if (!confettiRef.current) return;

    confettiRef.current({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: orangeColors,
      ticks: 200,
      gravity: 1,
      scalar: 1.2,
      drift: 0,
    });
  }, []);

  const fireConfettiContinuous = useCallback((duration: number = 3000) => {
    if (!confettiRef.current) return;

    const end = Date.now() + duration;

    const frame = () => {
      confettiRef.current!({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: orangeColors,
      });

      confettiRef.current!({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: orangeColors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  const fireConfettiExplosion = useCallback(() => {
    if (!confettiRef.current) return;

    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 0,
      colors: orangeColors,
    };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confettiRef.current!({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confettiRef.current!({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  }, []);

  const fireConfettiStars = useCallback(() => {
    if (!confettiRef.current) return;

    const defaults = {
      spread: 360,
      ticks: 50,
      gravity: 0,
      decay: 0.94,
      startVelocity: 30,
      colors: orangeColors,
      shapes: ["star" as const],
      scalar: 1.5,
    };

    function shoot() {
      confettiRef.current!({
        ...defaults,
        particleCount: 40,
        scalar: 1.2,
      });

      confettiRef.current!({
        ...defaults,
        particleCount: 10,
        scalar: 0.75,
      });
    }

    setTimeout(shoot, 0);
    setTimeout(shoot, 100);
    setTimeout(shoot, 200);
  }, []);

  const fireConfettiRealistic = useCallback(() => {
    if (!confettiRef.current) return;

    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: orangeColors,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confettiRef.current!({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });

    fire(0.2, {
      spread: 60,
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  return {
    fireConfetti,
    fireConfettiContinuous,
    fireConfettiExplosion,
    fireConfettiStars,
    fireConfettiRealistic,
  };
}
