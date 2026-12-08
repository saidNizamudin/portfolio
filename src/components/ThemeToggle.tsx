"use client";

import { useCallback, useEffect, useId, useRef, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import {
  getResolvedTheme,
  getThemePreference,
  hydrateThemeFromDom,
  readStoredTheme,
  setTheme,
  subscribeTheme,
  type Theme,
  THEMES,
} from "@/lib/theme";

const LABELS: Record<Theme, string> = {
  light: "Light",
  system: "System",
  dark: "Dark",
};

const ICONS = {
  light: Sun,
  system: Monitor,
  dark: Moon,
} as const;

function subscribeNothing() {
  return () => {};
}

function getRevealRadius(x: number, y: number) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const distances = [
    Math.hypot(x, y),
    Math.hypot(vw - x, y),
    Math.hypot(x, vh - y),
    Math.hypot(vw - x, vh - y),
  ];
  return Math.max(...distances);
}

function applyThemeWithReveal(theme: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const run = () => setTheme(theme);

  const reduced =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canTransition =
    !reduced &&
    typeof document.startViewTransition === "function" &&
    origin;

  if (!canTransition) {
    run();
    return;
  }

  root.style.setProperty("--theme-x", `${origin.x}px`);
  root.style.setProperty("--theme-y", `${origin.y}px`);
  root.style.setProperty("--theme-r", `${getRevealRadius(origin.x, origin.y)}px`);
  root.classList.add("theme-revealing");

  const transition = document.startViewTransition(run);
  transition.finished.finally(() => {
    root.classList.remove("theme-revealing");
    root.style.removeProperty("--theme-x");
    root.style.removeProperty("--theme-y");
    root.style.removeProperty("--theme-r");
  });
}

type ThemeToggleProps = {
  className?: string;
};

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const groupId = useId();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mounted = useSyncExternalStore(subscribeNothing, () => true, () => false);

  const preference = useSyncExternalStore(
    subscribeTheme,
    getThemePreference,
    () => "system" as Theme,
  );

  useSyncExternalStore(subscribeTheme, getResolvedTheme, () => "light" as const);

  useEffect(() => {
    hydrateThemeFromDom();
    setTheme(readStoredTheme());

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (getThemePreference() === "system") {
        setTheme("system");
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const selectTheme = useCallback(
    (theme: Theme, event?: React.MouseEvent | React.KeyboardEvent) => {
      if (theme === preference) return;

      let origin: { x: number; y: number } | undefined;
      if (event && "clientX" in event && event.clientX > 0) {
        origin = { x: event.clientX, y: event.clientY };
      } else {
        const active = document.activeElement;
        if (active instanceof HTMLElement) {
          const rect = active.getBoundingClientRect();
          origin = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };
        }
      }

      applyThemeWithReveal(theme, origin);
    },
    [preference],
  );

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + delta + THEMES.length) % THEMES.length;
    buttonRefs.current[nextIndex]?.focus();
    selectTheme(THEMES[nextIndex], event);
  };

  const activeIndex = THEMES.indexOf(preference);

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className={`relative inline-flex items-center rounded-full border border-border bg-surface p-1 ${className}`}
    >
      {mounted ? (
        <span
          aria-hidden
          className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-accent-soft shadow-sm ring-1 ring-accent/25 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
      ) : null}

      {THEMES.map((theme, index) => {
        const Icon = ICONS[theme];
        const isActive = preference === theme;
        return (
          <button
            key={theme}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={LABELS[theme]}
            id={`${groupId}-${theme}`}
            tabIndex={isActive ? 0 : -1}
            onClick={(event) => selectTheme(theme, event)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 ${
              isActive
                ? "text-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
