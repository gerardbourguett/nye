import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, Outlet, useLocation } from "react-router";
import {
  Globe,
  Heart,
  Home,
  Radio,
  Map,
  MapPinned,
  Earth,
  BarChart3,
  Sparkles,
  Image,
  Menu,
  X,
} from "lucide-react";
import { ThemeSelector } from "~/components/theme-selector";
import { TimezoneNotifications } from "~/components/timezone-notifications";
import { AudioPlayer } from "~/components/audio-player";
import { PartyMode } from "~/components/party-mode";

export default function Layout() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/tribute", label: "Tribute", icon: Heart },
    { to: "/roadto2026", label: "Road To 2026", icon: Globe },
    { to: "/stream", label: "Stream", icon: Radio },
    { to: "/traditions", label: "Traditions", icon: Sparkles },
    { to: "/gallery", label: "Gallery", icon: Image },
    { to: "/map", label: "Map", icon: Map },
    { to: "/stats", label: "Stats", icon: BarChart3 },
    { to: "/globe", label: "3D Globe", icon: Earth },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50"
      >
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-lg sm:text-xl md:text-2xl font-bold text-gradient-orange"
            >
              #2026Live
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-4 xl:gap-6 text-sm font-medium">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);

              return (
                <Link key={link.to} to={link.to}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                      active
                        ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent glow-orange"
                        : "hover:text-primary dark:hover:text-accent hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon size={16} />
                    <span>{link.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl font-bold text-gradient-orange">#2026Live</h2>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-2">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const active = isActive(link.to);

                    return (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <motion.div
                          whileTap={{ scale: 0.98 }}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                            active
                              ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent glow-orange"
                              : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <Icon size={20} />
                          <span className="font-medium">{link.label}</span>
                        </motion.div>
                      </Link>
                    );
                  })}
                </nav>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                    New Year 2026 • Worldwide
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <Outlet />

      {/* Theme Selector - Floating Button */}
      <ThemeSelector />

      {/* Audio Player - Floating Button */}
      <AudioPlayer />

      {/* Timezone Notifications - Floating Button */}
      <TimezoneNotifications />

      {/* Party Mode - Floating Button & Effects */}
      <PartyMode />
    </div>
  );
}
