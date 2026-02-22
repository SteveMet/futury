"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

const lightVars: Record<string, string> = {
  "--color-primary": "#FFFFFF",
  "--color-secondary": "#F5F5F5",
  "--color-surface": "#F0F0F0",
  "--color-surface-elevated": "#FFFFFF",
  "--color-accent": "#B08D5B",
  "--color-accent-light": "#C8A97E",
  "--color-muted": "#6B7280",
  "--color-foreground": "#1A1A1A",
  "--color-background": "#FAFAFA",
  "--color-border": "rgba(0, 0, 0, 0.1)",
  "--color-border-subtle": "rgba(0, 0, 0, 0.05)",
  "--glass-bg": "rgba(255, 255, 255, 0.8)",
  "--glass-border": "rgba(0, 0, 0, 0.08)",
  "--glass-shadow": "0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
  "--glass-hover-bg": "rgba(255, 255, 255, 0.95)",
  "--glass-hover-border": "rgba(176, 141, 91, 0.3)",
  "--glass-hover-shadow": "0 2px 8px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.06)",
  "--overlay-nav": "rgba(255, 255, 255, 0.85)",
  "--overlay-mobile-menu": "rgba(255, 255, 255, 0.97)",
};

const darkVars: Record<string, string> = {
  "--color-primary": "#000000",
  "--color-secondary": "#1E1E1E",
  "--color-surface": "#111111",
  "--color-surface-elevated": "#1A1A1A",
  "--color-accent": "#C8A97E",
  "--color-accent-light": "#E8D5B5",
  "--color-muted": "#A0A0A0",
  "--color-foreground": "#FFFFFF",
  "--color-background": "#000000",
  "--color-border": "rgba(255, 255, 255, 0.1)",
  "--color-border-subtle": "rgba(255, 255, 255, 0.05)",
  "--glass-bg": "rgba(255, 255, 255, 0.05)",
  "--glass-border": "rgba(255, 255, 255, 0.10)",
  "--glass-shadow": "none",
  "--glass-hover-bg": "rgba(255, 255, 255, 0.08)",
  "--glass-hover-border": "rgba(200, 169, 126, 0.25)",
  "--glass-hover-shadow": "none",
  "--overlay-nav": "rgba(0, 0, 0, 0.8)",
  "--overlay-mobile-menu": "rgba(0, 0, 0, 0.95)",
};

function applyThemeVars(theme: Theme) {
  const vars = theme === "light" ? lightVars : darkVars;
  const root = document.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
  root.classList.remove("dark", "light");
  root.classList.add(theme);
}

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    const initial = stored || "dark";
    setTheme(initial);
    applyThemeVars(initial);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyThemeVars(next);
    localStorage.setItem("theme", next);
  };

  // Prevent flash of wrong theme
  if (!mounted) return null;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
