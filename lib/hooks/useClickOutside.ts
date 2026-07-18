"use client";

import { useEffect, type RefObject } from "react";

/**
 * Calls `onOutside` whenever a click happens outside of the given ref's element.
 * Used by the language switcher dropdown.
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T>,
  onOutside: () => void
): void {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onOutside();
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [ref, onOutside]);
}
