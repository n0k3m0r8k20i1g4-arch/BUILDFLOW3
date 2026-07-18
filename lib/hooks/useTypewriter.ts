"use client";

import { useEffect, useRef, useState } from "react";

const TYPE_SPEED_MS = 32;
const DELETE_SPEED_MS = 12;
const HOLD_AFTER_TYPE_MS = 2200;
const HOLD_AFTER_DELETE_MS = 400;
const DELETE_CHUNK = 3;

/**
 * Cycles through `lines`, typing and deleting each one, and returns the
 * current partial string to use as a <textarea> placeholder.
 *
 * Respects `prefers-reduced-motion` by freezing on the first line.
 * Restarts automatically whenever `lines` changes (e.g. on language switch).
 */
export function useTypewriter(lines: string[]): string {
  const [text, setText] = useState("");
  const lineIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    lineIndex.current = 0;
    charIndex.current = 0;
    deleting.current = false;

    if (lines.length === 0) {
      setText("");
      return;
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setText(lines[0]);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout>;

    function step() {
      const full = lines[lineIndex.current % lines.length];

      if (!deleting.current) {
        charIndex.current += 1;
        setText(full.slice(0, charIndex.current));
        if (charIndex.current >= full.length) {
          deleting.current = true;
          timeoutId = setTimeout(step, HOLD_AFTER_TYPE_MS);
          return;
        }
      } else {
        charIndex.current = Math.max(0, charIndex.current - DELETE_CHUNK);
        setText(full.slice(0, charIndex.current));
        if (charIndex.current === 0) {
          deleting.current = false;
          lineIndex.current = (lineIndex.current + 1) % lines.length;
          timeoutId = setTimeout(step, HOLD_AFTER_DELETE_MS);
          return;
        }
      }

      timeoutId = setTimeout(step, deleting.current ? DELETE_SPEED_MS : TYPE_SPEED_MS);
    }

    timeoutId = setTimeout(step, TYPE_SPEED_MS);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines.join("|")]);

  return text;
}
