import { motion } from "motion/react";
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
} from "lucide-react";
import { ThemeSelector } from "~/components/theme-selector";
import { TimezoneNotifications } from "~/components/timezone-notifications";
import { AudioPlayer } from "~/components/audio-player";
import { PartyMode } from "~/components/party-mode";

export default function Layout() {
  const location = useLocation();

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
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-lg sm:text-xl md:text-2xl font-bold text-gradient-orange"
            >
              #2026Live
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-4 lg:gap-6 text-sm font-medium">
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

          {/* Mobile Navigation */}
          <div className="flex md:hidden gap-2 sm:gap-3">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);

              return (
                <Link key={link.to} to={link.to}>
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className={`p-1.5 sm:p-2 rounded-lg transition-all ${
                      active
                        ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent glow-orange"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </motion.nav>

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
