"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Check local storage or preference
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      // Default to dark
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // To avoid hydration mismatch, we default to dark server-side.
  // We use suppressHydrationWarning in layout.tsx to handle the attribute mismatch if any.

  // We strictly need the Provider to be present for useTheme to work in children.
  // The 'mounted' check only matters for knowing if we are on client to access localStorage.

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Script to set initial theme from localStorage to avoid flash - optional but good */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var localTheme = localStorage.getItem('theme');
                var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches === true;
                if (!localTheme && supportDarkMode) localTheme = 'dark';
                if (!localTheme) localTheme = 'dark'; // default
                document.documentElement.setAttribute('data-theme', localTheme);
              } catch (e) {}
            })();
          `,
        }}
      />
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
