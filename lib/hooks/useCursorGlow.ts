"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Returns a ref to attach to a container element. While the pointer moves
 * inside it, updates the --mx / --my CSS custom properties (read by
 * .hero__glow in styles/globals.css) so the soft gold glow follows the cursor.
 * No-ops under prefers-reduced-motion.
 */
export function useCursorGlow<T extends HTMLElement>(): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    function handleMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      el!.style.setProperty("--mx", `${mx}%`);
      el!.style.setProperty("--my", `${my}%`);
    }

    el.addEventListener("mousemove", handleMove);
    return () => el.removeEventListener("mousemove", handleMove);
  }, []);

  return ref;
}
