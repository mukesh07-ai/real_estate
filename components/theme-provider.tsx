"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState, useCallback } from "react"

// ── Types ────────────────────────────────────────────────────────────────────
export type Theme = "light" | "dark" | "system"
export type ResolvedTheme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  /** next-themes compat alias */
  systemTheme: ResolvedTheme
}

// ── Context ──────────────────────────────────────────────────────────────────
const ThemeContext = createContext<ThemeContextValue>({
  theme: "system",
  resolvedTheme: "light",
  setTheme: () => null,
  toggleTheme: () => null,
  systemTheme: "light",
})

// ── Helpers ──────────────────────────────────────────────────────────────────
function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function applyTheme(resolved: ResolvedTheme) {
  const root = document.documentElement
  // Apply data-theme for our CSS variable token system (tokens.css)
  root.setAttribute("data-theme", resolved)
  // Also sync .dark class for shadcn/ui compatibility
  if (resolved === "dark") {
    root.classList.add("dark")
  } else {
    root.classList.remove("dark")
  }
}

// ── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system")
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light")

  useEffect(() => {
    // Load saved preference from localStorage (next-themes uses "theme" key)
    let saved: Theme = "system"
    try {
      saved = (localStorage.getItem("theme") as Theme) || "system"
    } catch { }

    setThemeState(saved)
    const resolved = saved === "system" ? getSystemTheme() : (saved as ResolvedTheme)
    setResolvedTheme(resolved)
    applyTheme(resolved)

    // Respond to OS preference changes
    const mql = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = (e: MediaQueryListEvent) => {
      if (saved === "system") {
        const next: ResolvedTheme = e.matches ? "dark" : "light"
        setResolvedTheme(next)
        applyTheme(next)
      }
    }
    mql.addEventListener("change", handleChange)
    return () => mql.removeEventListener("change", handleChange)
  }, [])

  const setTheme = useCallback((newTheme: Theme) => {
    try { localStorage.setItem("theme", newTheme) } catch { }
    setThemeState(newTheme)
    const resolved = newTheme === "system" ? getSystemTheme() : (newTheme as ResolvedTheme)
    setResolvedTheme(resolved)
    applyTheme(resolved)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }, [resolvedTheme, setTheme])

  return (
    <ThemeContext.Provider
      value={{ theme, resolvedTheme, setTheme, toggleTheme, systemTheme: getSystemTheme() }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// ── Hook — for our components + next-themes API compat ───────────────────────
export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")
  return context
}
