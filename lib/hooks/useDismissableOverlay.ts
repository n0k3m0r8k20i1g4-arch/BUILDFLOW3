"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useClickOutside } from "./useClickOutside";

export interface UseDismissableOverlayOptions<T extends HTMLElement> {
  isOpen: boolean;
  onDismiss: () => void;
  /** Element to focus when the overlay opens; defaults to the container itself. */
  initialFocusRef?: RefObject<T>;
}

/**
 * Shared behavior for a modal-like overlay: Escape closes it, clicking
 * outside its container closes it (reusing `useClickOutside` rather than
 * reimplementing that part), and focus returns to whatever element
 * triggered it once it closes.
 *
 * Used by both `CommandBar` (a full modal) and `PromptCoach` (an inline
 * panel) so the two don't each define their own, potentially diverging,
 * version of this. `LanguageMenu`'s lightweight dropdown intentionally
 * keeps using `useClickOutside` directly — it doesn't need Escape or
 * focus restoration, so migrating it here would be net-new behavior it
 * never asked for, not a fix.
 *
 * This does not implement a full Tab-cycling focus trap; for the two
 * current call sites (a single search input, a short form) that hasn't
 * been a real gap. Worth revisiting if a future overlay has many
 * interactive elements where escaping the trap via Tab would be
 * disorienting.
 */
export function useDismissableOverlay<T extends HTMLElement>(
  containerRef: RefObject<T>,
  { isOpen, onDismiss, initialFocusRef }: UseDismissableOverlayOptions<T>
): void {
  const triggerElementRef = useRef<HTMLElement | null>(null);

  useClickOutside(containerRef, () => {
    if (isOpen) onDismiss();
  });

  useEffect(() => {
    if (!isOpen) return undefined;

    triggerElementRef.current = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => {
      (initialFocusRef?.current ?? containerRef.current)?.focus();
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onDismiss();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      triggerElementRef.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);
}
