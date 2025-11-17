import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Palette, X, Sparkles, Zap, Cpu } from "lucide-react";
import { useTheme } from "~/contexts/theme-context";
import type { ThemeTemplate } from "~/contexts/theme-context";

export function ThemeSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { template, setTemplate } = useTheme();

  const templates: Array<{
    id: ThemeTemplate;
    name: string;
    description: string;
    icon: typeof Sparkles;
    preview: string;
  }> = [
    {
      id: "elegant",
      name: "Elegant",
      description: "Minimalist orange theme",
      icon: Sparkles,
      preview: "linear-gradient(135deg, #f97316, #fb923c)",
    },
    {
      id: "energetic",
      name: "Energetic",
      description: "Vibrant multicolor",
      icon: Zap,
      preview: "linear-gradient(135deg, #ec4899, #8b5cf6, #3b82f6)",
    },
    {
      id: "futuristic",
      name: "Futuristic",
      description: "Neon cyber aesthetic",
      icon: Cpu,
      preview: "linear-gradient(135deg, #22d3ee, #a855f7)",
    },
  ];

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl glow-orange"
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Change theme"
      >
        <Palette size={24} />
      </motion.button>

      {/* Theme Selector Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl p-6"
            >
              <div className="glass-orange-vivid rounded-2xl shadow-2xl glow-orange-strong p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
                      Choose Your Style
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Select a theme template for 2026
                    </p>
                  </div>
                  <motion.button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                {/* Theme Options */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {templates.map((tmpl) => {
                    const Icon = tmpl.icon;
                    const isActive = template === tmpl.id;

                    return (
                      <motion.button
                        key={tmpl.id}
                        onClick={() => {
                          setTemplate(tmpl.id);
                          setTimeout(() => setIsOpen(false), 500);
                        }}
                        className={`relative p-6 rounded-xl border-2 transition-all ${
                          isActive
                            ? "border-primary dark:border-accent shadow-lg glow-orange"
                            : "border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600"
                        }`}
                        whileHover={{ scale: 1.05, y: -4 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {/* Preview Gradient */}
                        <div
                          className="w-full h-20 rounded-lg mb-4 shadow-md"
                          style={{ background: tmpl.preview }}
                        />

                        {/* Icon */}
                        <div className="flex items-center justify-center mb-3">
                          <Icon
                            size={28}
                            className={
                              isActive
                                ? "text-primary dark:text-accent"
                                : "text-slate-600 dark:text-slate-400"
                            }
                          />
                        </div>

                        {/* Name */}
                        <h3
                          className={`text-lg font-bold mb-1 ${
                            isActive
                              ? "text-primary dark:text-accent"
                              : "text-slate-900 dark:text-white"
                          }`}
                        >
                          {tmpl.name}
                        </h3>

                        {/* Description */}
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {tmpl.description}
                        </p>

                        {/* Active Indicator */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-3 h-3 rounded-full bg-primary dark:bg-accent glow-orange"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Info Text */}
                <p className="text-xs text-slate-500 dark:text-slate-500 text-center mt-6">
                  Your theme preference will be saved automatically
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
