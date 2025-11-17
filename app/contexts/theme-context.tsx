import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type ThemeTemplate = "elegant" | "energetic" | "futuristic";
export type ThemeMode = "light" | "dark";

interface ThemeContextType {
  template: ThemeTemplate;
  mode: ThemeMode;
  setTemplate: (template: ThemeTemplate) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const TEMPLATE_STORAGE_KEY = "nye-theme-template";
const MODE_STORAGE_KEY = "vite-ui-theme";

export function MultiThemeProvider({ children }: { children: ReactNode }) {
  const [template, setTemplateState] = useState<ThemeTemplate>("elegant");
  const [mode, setModeState] = useState<ThemeMode>("dark");

  // Initialize from localStorage
  useEffect(() => {
    const savedTemplate = localStorage.getItem(TEMPLATE_STORAGE_KEY) as ThemeTemplate;
    const savedMode = localStorage.getItem(MODE_STORAGE_KEY) as ThemeMode;

    if (savedTemplate && ["elegant", "energetic", "futuristic"].includes(savedTemplate)) {
      setTemplateState(savedTemplate);
    }

    if (savedMode && ["light", "dark"].includes(savedMode)) {
      setModeState(savedMode);
    }
  }, []);

  // Apply theme classes to document
  useEffect(() => {
    const root = document.documentElement;

    // Remove all template classes
    root.classList.remove("template-elegant", "template-energetic", "template-futuristic");

    // Add current template class
    root.classList.add(`template-${template}`);

    // Apply dark/light mode
    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [template, mode]);

  const setTemplate = (newTemplate: ThemeTemplate) => {
    setTemplateState(newTemplate);
    localStorage.setItem(TEMPLATE_STORAGE_KEY, newTemplate);
  };

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    localStorage.setItem(MODE_STORAGE_KEY, newMode);
  };

  const toggleMode = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ template, mode, setTemplate, setMode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a MultiThemeProvider");
  }
  return context;
}
