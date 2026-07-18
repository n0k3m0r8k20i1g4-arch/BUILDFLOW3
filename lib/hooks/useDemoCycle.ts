"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type DemoTheme = "violet" | "coral" | "teal" | "navy";

const THEMES: DemoTheme[] = ["violet", "coral", "teal", "navy"];

const DEMO_URLS = [
  "tsuchi-to-akari.buildflow.site",
  "roast-note.buildflow.site",
  "ma-architects.buildflow.site",
  "studio-hop.buildflow.site",
];

const AUTO_CYCLE_INTERVAL_MS = 4200;
const SWAP_DELAY_MS = 650;

export interface UseDemoCycleResult {
  theme: DemoTheme;
  url: string;
  isLoading: boolean;
  /** Manually advance to the next theme (used internally by the auto-cycle). */
  trigger: () => void;
}

/**
 * Manages the mini "browser" preview in the hero: it loops through a few
 * color themes on its own to suggest "AI can generate many kinds of
 * sites" before the visitor has generated anything for real.
 *
 * Pass `enabled={false}` (see PreviewPanel) once a real generation is in
 * flight or has produced a result, so the decorative loop doesn't keep
 * cycling underneath/behind the real content.
 */
export function useDemoCycle(enabled: boolean = true): UseDemoCycleResult {
  const [themeIndex, setThemeIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const swapTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const advance = useCallback(() => {
    setIsLoading(true);
    swapTimeoutRef.current = setTimeout(() => {
      setThemeIndex((i) => (i + 1) % THEMES.length);
      setIsLoading(false);
    }, SWAP_DELAY_MS);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const intervalId = setInterval(advance, AUTO_CYCLE_INTERVAL_MS);
    return () => {
      clearInterval(intervalId);
      clearTimeout(swapTimeoutRef.current);
    };
  }, [advance, enabled]);

  return {
    theme: THEMES[themeIndex],
    url: DEMO_URLS[themeIndex],
    isLoading,
    trigger: advance,
  };
}
