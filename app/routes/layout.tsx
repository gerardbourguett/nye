import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, Outlet, useLocation } from "react-router";
import { Home, MapPin, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "~/contexts/theme-context";

export default function Layout() {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { mode, toggleMode } = useTheme();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path: string) =>
    isActive(path)
      ? "flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium bg-sidebar-accent text-sidebar-primary"
      : "flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary";

  return (
    <div className="min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-[240px] z-40 flex-col bg-sidebar/80 backdrop-blur-md border-r border-sidebar-border hidden lg:flex">
        <div className="flex flex-col h-full">
          {/* Brand */}
          <div className="p-6">
            <Link to="/">
              <span className="text-sidebar-primary font-bold text-lg">
                #2027Live
              </span>
            </Link>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-4 space-y-1">
            <Link to="/" className={navLinkClass("/")}>
              <Home size={16} />
              <span>Home</span>
            </Link>
            <Link to="/road-to-2027" className={navLinkClass("/road-to-2027")}>
              <MapPin size={16} />
              <span>Road to 2027</span>
            </Link>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <button
              onClick={toggleMode}
              className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary transition-colors"
              aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
            >
              {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              <span>{mode === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Hamburger button (mobile only) */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-md bg-background/80 backdrop-blur-sm border border-border"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              className="fixed left-0 top-0 bottom-0 w-[280px] z-50 flex flex-col bg-sidebar border-r border-sidebar-border lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
            >
              {/* Close button */}
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-md hover:bg-sidebar-accent transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col h-full">
                {/* Brand */}
                <div className="p-6">
                  <Link to="/" onClick={() => setIsMobileOpen(false)}>
                    <span className="text-sidebar-primary font-bold text-lg">
                      #2027Live
                    </span>
                  </Link>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-4 space-y-1">
                  <Link
                    to="/"
                    onClick={() => setIsMobileOpen(false)}
                    className={navLinkClass("/")}
                  >
                    <Home size={16} />
                    <span>Home</span>
                  </Link>
                  <Link
                    to="/road-to-2027"
                    onClick={() => setIsMobileOpen(false)}
                    className={navLinkClass("/road-to-2027")}
                  >
                    <MapPin size={16} />
                    <span>Road to 2027</span>
                  </Link>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-sidebar-border">
                  <button
                    onClick={toggleMode}
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-primary transition-colors"
                    aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
                  >
                    {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                    <span>{mode === "dark" ? "Light mode" : "Dark mode"}</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="lg:pl-[240px] min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
