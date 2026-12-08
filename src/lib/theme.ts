export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export const THEMES: Theme[] = ["light", "system", "dark"];

type ThemeListener = () => void;

let preference: Theme = "system";
let resolved: ResolvedTheme = "light";
const listeners = new Set<ThemeListener>();

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function resolveTheme(theme: Theme): ResolvedTheme {
  return theme === "system" ? getSystemTheme() : theme;
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function applyTheme(theme: Theme) {
  const nextResolved = resolveTheme(theme);
  preference = theme;
  resolved = nextResolved;

  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = nextResolved;
    document.documentElement.style.colorScheme = nextResolved;
  }

  notify();
}

export function setTheme(theme: Theme) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage failures (private mode, quota, etc.)
    }
  }
  applyTheme(theme);
}

export function getThemePreference(): Theme {
  return preference;
}

export function getResolvedTheme(): ResolvedTheme {
  return resolved;
}

export function subscribeTheme(listener: ThemeListener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function readStoredTheme(): Theme {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    // ignore
  }
  return "system";
}

export function hydrateThemeFromDom() {
  if (typeof document === "undefined") return;
  const attr = document.documentElement.dataset.theme;
  resolved = attr === "dark" ? "dark" : "light";
  preference = readStoredTheme();
}

/** Blocking init script — runs before paint to avoid FOUC. */
export const THEME_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"&&t!=="system")t="system";var r=t==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;var d=document.documentElement;d.dataset.theme=r;d.style.colorScheme=r;}catch(e){document.documentElement.dataset.theme="light";document.documentElement.style.colorScheme="light";}})();`;
