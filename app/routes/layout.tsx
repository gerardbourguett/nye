import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, Outlet, useLocation } from "react-router";
import { Menu, Moon, Radio, Sun, X } from "lucide-react";
import { useTheme } from "~/contexts/theme-context";

const links = [
  { to: "/", label: "Countdown" },
  { to: "/road-to-2027", label: "World timeline" },
];

export default function Layout() {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { mode, toggleMode } = useTheme();

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <div className="site-shell">
      <header className="broadcast-header">
        <Link to="/" className="broadcast-brand" aria-label="Nye.Today home">
          <span className="broadcast-mark"><Radio size={15} aria-hidden="true" /></span>
          <span>Nye.Today</span>
        </Link>

        <div className="broadcast-status" aria-label="Live global New Year coverage">
          <span className="status-dot" />
          Live global desk
        </div>

        <nav className="broadcast-nav" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.to} to={link.to} data-active={isActive(link.to)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <button className="theme-switch" onClick={toggleMode} aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
          {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button className="menu-switch" onClick={() => setIsMobileOpen(true)} aria-label="Open menu">
          <Menu size={19} />
        </button>
      </header>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="mobile-menu-close" onClick={() => setIsMobileOpen(false)} aria-label="Close menu"><X size={22} /></button>
            <p className="mobile-menu-kicker">Global New Year coverage</p>
            <nav aria-label="Mobile navigation">
              {links.map((link, index) => (
                <Link key={link.to} to={link.to} onClick={() => setIsMobileOpen(false)} data-active={isActive(link.to)}>
                  <span>0{index + 1}</span>{link.label}
                </Link>
              ))}
            </nav>
            <button className="mobile-theme-switch" onClick={toggleMode}>
              {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {mode === "dark" ? "Light edition" : "Dark edition"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="site-content"><Outlet /></main>
    </div>
  );
}
