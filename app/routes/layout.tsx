import { motion } from "motion/react";
import { Link, Outlet, useLocation } from "react-router";
import { Globe, Heart, Home, Radio, Map, MapPinned, Earth, BarChart3 } from "lucide-react";
import { ThemeSelector } from "~/components/theme-selector";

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
    { to: "/map", label: "Map", icon: Map },
    { to: "/interactive-map", label: "Interactive", icon: MapPinned },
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
        <div className="container mx-auto px-2 sm:px-3 py-2 sm:py-2.5 flex items-center justify-between gap-2">
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gradient-orange whitespace-nowrap"
            >
              #2026
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-2 xl:gap-3 text-xs xl:text-sm font-medium">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);

              return (
                <Link key={link.to} to={link.to}>
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 rounded-lg transition-all ${
                      active
                        ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent glow-orange"
                        : "hover:text-primary dark:hover:text-accent hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon size={14} className="xl:w-4 xl:h-4" />
                    <span className="whitespace-nowrap text-xs xl:text-sm">{link.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Navigation - Icons only with compact spacing */}
          <div className="flex lg:hidden gap-0.5 sm:gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.to);

              return (
                <Link key={link.to} to={link.to}>
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className={`p-1 sm:p-1.5 rounded-md transition-all ${
                      active
                        ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-accent glow-orange"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                    title={link.label}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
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
    </div>
  );
}
