import { useState, useEffect } from "react";
import { Share2, Twitter, Facebook, Link2, Globe } from "lucide-react";
import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";

// Agregar Google Fonts para tipografía digital
if (typeof document !== "undefined") {
  const link = document.createElement("link");
  link.href =
    "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Orbitron:wght@400;700;900&display=swap";
  link.rel = "stylesheet";
  document.head.appendChild(link);
}

export function Welcome() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [yearProgress, setYearProgress] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const newYear = new Date(now.getFullYear() + 1, 0, 1);
      const difference = newYear.getTime() - now.getTime();

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });

      // Calculate year progress with high precision
      const startOfYear = new Date(now.getFullYear(), 0, 1);
      const endOfYear = new Date(now.getFullYear() + 1, 0, 1);
      const totalYear = endOfYear.getTime() - startOfYear.getTime();
      const elapsed = now.getTime() - startOfYear.getTime();
      const newProgress = (elapsed / totalYear) * 100;
      setYearProgress(newProgress);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const shareUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied!");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-2xl font-semibold text-sky-500"
          >
            Nye.Today
          </motion.div>
          <div className="flex gap-6 text-sm font-medium">
            <motion.a
              whileHover={{ y: -1 }}
              href="/"
              className="hover:text-sky-500 transition-colors"
            >
              Home
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              href="/roadto2026"
              className="hover:text-sky-500 transition-colors flex items-center gap-1"
            >
              <Globe size={16} />
              Stream
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              href="/live"
              className="hover:text-sky-500 transition-colors"
            >
              LIVE
            </motion.a>
          </div>
        </div>
      </motion.nav>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 py-12"
      >
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="text-center mb-20 mt-16">
          <motion.h1
            className="text-8xl md:text-10xl font-black mb-8"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ fontFamily: "Orbitron, monospace" }}
          >
            <span
              className="text-white"
              style={{ textShadow: "0 0 30px rgba(255,255,255,0.5)" }}
            >
              #2026
            </span>
            <span
              className="text-cyan-400"
              style={{ textShadow: "0 0 40px #22d3ee, 0 0 80px #06b6d4" }}
            >
              Live
            </span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            Track New Year's Eve around the world in{" "}
            <span className="text-cyan-400 font-bold">real-time</span>
          </motion.p>

          {/* Elementos decorativos */}
          <motion.div
            className="flex justify-center mt-8 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full bg-cyan-400 animate-pulse`}
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Year Progress Bar */}
        <motion.div variants={itemVariants} className="max-w-5xl mx-auto mb-20">
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
            <CardContent className="p-0">
              {/* Display tipo LCD moderno */}
              <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 border-2 border-cyan-500/30 shadow-2xl">
                {/* Efecto de líneas de escaneado */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none" />

                {/* Header del display */}
                <div className="flex justify-between items-center mb-8">
                  <div
                    className="text-2xl font-bold text-cyan-400 digital-font tracking-wider"
                    style={{
                      fontFamily: "Orbitron, monospace",
                      textShadow: "0 0 15px #22d3ee, 0 0 30px #22d3ee",
                    }}
                  >
                    2025
                  </div>
                  <div className="text-center">
                    <div
                      className="text-6xl md:text-7xl font-black text-cyan-400 tabular-nums mb-2"
                      style={{
                        fontFamily: "Orbitron, monospace",
                        textShadow:
                          "0 0 20px #22d3ee, 0 0 40px #06b6d4, 0 0 60px #0891b2",
                      }}
                    >
                      <NumberFlow
                        value={yearProgress}
                        format={{
                          minimumFractionDigits: 4,
                          maximumFractionDigits: 4,
                        }}
                      />
                      <span className="text-cyan-300 text-5xl md:text-6xl">
                        %
                      </span>
                    </div>
                    <div
                      className="text-sm text-cyan-300/80 font-mono tracking-[0.3em] animate-pulse"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      YEAR PROGRESS
                    </div>
                  </div>
                  <div
                    className="text-2xl font-bold text-cyan-400 digital-font tracking-wider"
                    style={{
                      fontFamily: "Orbitron, monospace",
                      textShadow: "0 0 15px #22d3ee, 0 0 30px #22d3ee",
                    }}
                  >
                    2026
                  </div>
                </div>

                {/* Barra de progreso cyber */}
                <div className="relative mb-6">
                  <div className="w-full bg-gray-800/50 rounded-sm h-6 border border-cyan-500/30 shadow-inner overflow-hidden backdrop-blur">
                    <motion.div
                      className="h-full relative"
                      initial={{ width: "0%" }}
                      animate={{ width: `${yearProgress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      style={{
                        background:
                          "linear-gradient(90deg, #06b6d4, #22d3ee, #67e8f9, #a5f3fc)",
                        boxShadow:
                          "0 0 20px #22d3ee, 0 0 40px #06b6d4, inset 0 2px 0 rgba(255,255,255,0.2)",
                      }}
                    >
                      {/* Efecto de scan line animado */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-scan-line" />
                      {/* Punto de progreso */}
                      <div className="absolute right-0 top-0 w-1 h-full bg-white animate-pulse" />
                    </motion.div>
                  </div>

                  {/* Grid de segmentos */}
                  <div className="absolute top-0 left-0 w-full h-6 flex justify-between items-center px-1">
                    {[...Array(20)].map((_, i) => (
                      <div key={i} className="w-px h-3 bg-cyan-500/40" />
                    ))}
                  </div>
                </div>

                {/* Footer del display */}
                <div
                  className="flex justify-between items-center text-xs text-cyan-300/70 font-mono"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    START: JAN 01 00:00:00
                  </span>
                  <span className="flex items-center gap-2 text-green-400 font-bold">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                    LIVE
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
                    END: DEC 31 23:59:59
                  </span>
                </div>
              </div>

              {/* Panel de estadísticas mejorado */}
              <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
                    <div
                      className="text-3xl font-bold text-cyan-400 font-mono mb-1"
                      style={{
                        fontFamily: "Orbitron, monospace",
                        textShadow: "0 0 10px #22d3ee",
                      }}
                    >
                      <NumberFlow
                        value={Math.floor((yearProgress / 100) * 365)}
                      />
                    </div>
                    <div
                      className="text-xs text-cyan-300/80 font-semibold tracking-wider"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      DAYS ELAPSED
                    </div>
                    <div className="w-full bg-slate-700 h-1 rounded mt-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1 rounded"
                        style={{ width: `${yearProgress}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300">
                    <div
                      className="text-3xl font-bold text-orange-400 font-mono mb-1"
                      style={{
                        fontFamily: "Orbitron, monospace",
                        textShadow: "0 0 10px #fb923c",
                      }}
                    >
                      <NumberFlow
                        value={365 - Math.floor((yearProgress / 100) * 365)}
                      />
                    </div>
                    <div
                      className="text-xs text-orange-300/80 font-semibold tracking-wider"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      DAYS REMAINING
                    </div>
                    <div className="w-full bg-slate-700 h-1 rounded mt-2">
                      <div
                        className="bg-gradient-to-r from-orange-500 to-red-500 h-1 rounded"
                        style={{ width: `${100 - yearProgress}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
                    <div
                      className="text-3xl font-bold text-purple-400 font-mono mb-1"
                      style={{
                        fontFamily: "Orbitron, monospace",
                        textShadow: "0 0 10px #a855f7",
                      }}
                    >
                      <NumberFlow
                        value={Math.floor((yearProgress / 100) * 8760)}
                      />
                    </div>
                    <div
                      className="text-xs text-purple-300/80 font-semibold tracking-wider"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      HOURS ELAPSED
                    </div>
                    <div className="w-full bg-slate-700 h-1 rounded mt-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-1 rounded"
                        style={{ width: `${yearProgress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Countdown Clock */}
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto mb-20">
          <div className="mb-12 text-center">
            <h2
              className="text-4xl md:text-5xl text-white mb-4 font-bold"
              style={{ fontFamily: "Orbitron, monospace" }}
            >
              Countdown to <span className="text-cyan-400">2026</span>
            </h2>
            <p className="text-slate-400 text-lg">
              New Year's Eve is approaching
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                value: timeLeft.days,
                label: "Days",
                color: "cyan",
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                value: timeLeft.hours,
                label: "Hours",
                color: "purple",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                value: timeLeft.minutes,
                label: "Minutes",
                color: "green",
                gradient: "from-green-500 to-emerald-500",
              },
              {
                value: timeLeft.seconds,
                label: "Seconds",
                color: "orange",
                gradient: "from-orange-500 to-red-500",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card
                  className={`border-2 border-${item.color}-500/30 hover:border-${item.color}-500/60 transition-all duration-300 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl hover:shadow-${item.color}-500/20`}
                >
                  <CardContent className="pt-8 pb-8 text-center relative overflow-hidden">
                    {/* Efecto de fondo */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-5`}
                    />

                    <div
                      className={`text-7xl md:text-8xl font-black text-${item.color}-400 tabular-nums mb-4 relative z-10`}
                      style={{
                        fontFamily: "Orbitron, monospace",
                        textShadow: `0 0 20px var(--tw-${item.color}-400), 0 0 40px var(--tw-${item.color}-500)`,
                      }}
                    >
                      <NumberFlow
                        value={item.value}
                        format={{ minimumIntegerDigits: 2 }}
                      />
                    </div>

                    <div
                      className={`text-sm md:text-base text-${item.color}-300/80 font-semibold uppercase tracking-[0.3em] relative z-10`}
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      {item.label}
                    </div>

                    {/* Barra de progreso en cada card */}
                    <div className="w-full bg-slate-700/50 h-1 rounded mt-4 relative z-10">
                      <div
                        className={`bg-gradient-to-r ${item.gradient} h-1 rounded transition-all duration-1000`}
                        style={{
                          width:
                            item.label === "Seconds"
                              ? `${(item.value / 60) * 100}%`
                              : item.label === "Minutes"
                              ? `${(item.value / 60) * 100}%`
                              : item.label === "Hours"
                              ? `${(item.value / 24) * 100}%`
                              : `${(item.value / 365) * 100}%`,
                        }}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Share Section */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-20">
          <Card className="border-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl overflow-hidden">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <h3
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "Orbitron, monospace" }}
                >
                  Share the <span className="text-cyan-400">Countdown</span>
                </h3>
                <p
                  className="text-slate-400"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  Spread the New Year excitement
                </p>
              </div>

              <div className="flex items-center justify-center gap-6 flex-wrap">
                <span
                  className="text-slate-300 flex items-center gap-3 font-bold text-lg"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <Share2 size={24} className="text-cyan-400" />
                  Share:
                </span>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() =>
                      window.open(
                        `https://twitter.com/intent/tweet?text=Countdown to 2026! 🎉&url=${window.location.href}`,
                        "_blank"
                      )
                    }
                    size="lg"
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 font-semibold border border-blue-400/30 shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    <Twitter size={20} />
                    Twitter
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() =>
                      window.open(
                        `https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`,
                        "_blank"
                      )
                    }
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 font-semibold border border-blue-400/30 shadow-lg hover:shadow-indigo-500/20 transition-all duration-300"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    <Facebook size={20} />
                    Facebook
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={shareUrl}
                    variant="outline"
                    size="lg"
                    className="font-semibold bg-slate-800 border-cyan-500/30 hover:border-cyan-500/60 text-cyan-400 hover:bg-slate-700 shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
                    style={{ fontFamily: "JetBrains Mono, monospace" }}
                  >
                    <Link2 size={20} />
                    Copy Link
                  </Button>
                </motion.div>
              </div>

              {/* Decoración */}
              <div className="flex justify-center mt-6 gap-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 h-1 rounded-full bg-cyan-400/50 animate-pulse"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="border-t border-slate-200 dark:border-slate-800 mt-16"
      >
        <div className="container mx-auto px-4 py-8 text-center text-slate-500 dark:text-slate-500">
          <p className="mb-2 font-medium">
            Nye.Today - New Year's Eve 2026 Special
          </p>
          <p className="text-sm">© 2025 All rights reserved</p>
        </div>
      </motion.footer>
    </div>
  );
}
