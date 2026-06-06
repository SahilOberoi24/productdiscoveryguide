"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    // suppressHydrationWarning: title / label differ server (always "dark") vs
    // client (reads localStorage). Safe to suppress — visual-only attribute.
    <button
      suppressHydrationWarning
      onClick={toggle}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        color: "var(--text-3)",
      }}
    >
      <span suppressHydrationWarning>{isDark ? "☀️" : "🌙"}</span>
      <span suppressHydrationWarning>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
