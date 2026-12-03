"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

type Theme = "dark" | "light";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
  /** False during server render and hydration, so theme-dependent UI can wait. */
  ready: boolean;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggle: () => {},
  ready: false,
});

export const STORAGE_KEY = "ap-theme";

/**
 * The <html> class is the single source of truth — it is written before paint
 * by the inline script below, so it is already correct when React hydrates.
 * Subscribing to it with useSyncExternalStore avoids a setState-in-effect
 * round trip and keeps server and client markup in agreement.
 */
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

const readTheme = (): Theme =>
  document.documentElement.classList.contains("light") ? "light" : "dark";

/** Dark is the server-side and pre-hydration answer — it is the default theme. */
const serverTheme = (): Theme => "dark";

function applyTheme(next: Theme) {
  const root = document.documentElement;
  // Suppress the global colour transition so the swap reads as instant.
  root.classList.add("theme-switching");
  root.classList.toggle("light", next === "light");
  root.style.colorScheme = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage can be unavailable (private mode, blocked cookies) — ignore */
  }
  window.setTimeout(() => root.classList.remove("theme-switching"), 60);
  listeners.forEach((l) => l());
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const toggle = useCallback(() => {
    applyTheme(readTheme() === "dark" ? "light" : "dark");
  }, []);

  const value = useMemo(() => ({ theme, toggle, ready }), [theme, toggle, ready]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

/**
 * Runs before first paint to avoid a flash of the wrong theme.
 * Dark is the default by design: light is applied only when the visitor has
 * explicitly chosen it before, not merely because their OS prefers light.
 */
export const themeInitScript = `
(function(){try{
  if (localStorage.getItem('${STORAGE_KEY}') === 'light') {
    document.documentElement.classList.add('light');
    document.documentElement.style.colorScheme = 'light';
  }
}catch(e){}})();
`;
