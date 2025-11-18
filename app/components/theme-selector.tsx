import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "~/contexts/theme-context";

export function ThemeSelector() {
  const { mode, toggleMode } = useTheme();

  return (
    <motion.button
      onClick={toggleMode}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl glow-sky"
      whileHover={{ scale: 1.1, rotate: 180 }}
      whileTap={{ scale: 0.9 }}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
    >
      {mode === "dark" ? <Sun size={24} /> : <Moon size={24} />}
    </motion.button>
  );
}
