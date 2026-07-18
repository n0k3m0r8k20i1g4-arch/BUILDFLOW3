"use client";

import { useCallback, useMemo, useState } from "react";

const LABEL_MAX_LENGTH = 60;

export interface VersionEntry<T> {
  value: T;
  /** Human-readable description of what produced this version. */
  label: string;
  timestamp: string;
}

export interface UseVersionHistoryResult<T> {
  current: T | null;
  currentEntry: VersionEntry<T> | null;
  history: VersionEntry<T>[];
  index: number;
  canUndo: boolean;
  canRedo: boolean;
  /** Appends a new version after the current one, discarding any redo-able future. */
  push: (value: T, label: string) => void;
  /** Clears history and starts fresh with exactly one entry. */
  restart: (value: T, label: string) => void;
  /** Clears history entirely, back to the empty/idle state. */
  clear: () => void;
  undo: () => void;
  redo: () => void;
  /** Jump directly to any version by index, not just one step at a time. */
  goTo: (index: number) => void;
}

function truncateLabel(text: string): string {
  const trimmed = text.trim();
  return trimmed.length > LABEL_MAX_LENGTH ? `${trimmed.slice(0, LABEL_MAX_LENGTH)}…` : trimmed;
}

/**
 * A generic, network-free linear undo/redo/version-history state
 * machine. Deliberately knows nothing about `GeneratedSite`, `fetch`, or
 * any other domain concept — that's what makes it independently
 * reasonable-about (and, if ever needed, unit-testable) without spinning
 * up the whole generation pipeline, and directly reusable by anything
 * else in the app that needs undo/redo later (e.g. a future canvas
 * editor's element history — see ROADMAP.md Phase 2).
 *
 * `useSiteGenerator` is the thin domain layer that calls the AI APIs and
 * feeds results into one of these.
 */
export function useVersionHistory<T>(): UseVersionHistoryResult<T> {
  const [history, setHistory] = useState<VersionEntry<T>[]>([]);
  const [index, setIndex] = useState(-1);

  const push = useCallback(
    (value: T, label: string) => {
      const entry: VersionEntry<T> = { value, label: truncateLabel(label), timestamp: new Date().toISOString() };
      setHistory((prev) => [...prev.slice(0, index + 1), entry]);
      setIndex((prev) => prev + 1);
    },
    [index]
  );

  const restart = useCallback((value: T, label: string) => {
    setHistory([{ value, label: truncateLabel(label), timestamp: new Date().toISOString() }]);
    setIndex(0);
  }, []);

  const clear = useCallback(() => {
    setHistory([]);
    setIndex(-1);
  }, []);

  const undo = useCallback(() => setIndex((prev) => Math.max(0, prev - 1)), []);

  const redo = useCallback(() => {
    setIndex((prev) => Math.min(history.length - 1, prev + 1));
  }, [history.length]);

  const goTo = useCallback(
    (target: number) => setIndex(Math.max(0, Math.min(history.length - 1, target))),
    [history.length]
  );

  const currentEntry = index >= 0 ? history[index] ?? null : null;
  const current = currentEntry?.value ?? null;
  const canUndo = index > 0;
  const canRedo = index >= 0 && index < history.length - 1;

  return useMemo(
    () => ({ current, currentEntry, history, index, canUndo, canRedo, push, restart, clear, undo, redo, goTo }),
    [current, currentEntry, history, index, canUndo, canRedo, push, restart, clear, undo, redo, goTo]
  );
}
