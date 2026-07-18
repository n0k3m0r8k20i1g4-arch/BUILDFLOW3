"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import type { ComposerMode, Lang } from "@/types";
import type { GeneratedSite } from "@/lib/generation/types";
import type { GenerateResponseBody } from "@/app/api/generate/route";
import type { ReviseResponseBody } from "@/app/api/revise/route";
import { useVersionHistory, type VersionEntry } from "./useVersionHistory";

export type GeneratorStatus = "idle" | "loading" | "error" | "result";
export type HistoryEntry = VersionEntry<GeneratedSite>;

export interface UseSiteGeneratorResult {
  status: GeneratorStatus;
  /** The currently-viewed site (whatever the version history's cursor points at), or null before the first generation. */
  site: GeneratedSite | null;
  errorMessage: string | null;
  /** Calls POST /api/generate for a brand-new site and starts a fresh version history. */
  generate: (prompt: string, mode: ComposerMode, lang: Lang) => Promise<void>;
  /** Calls POST /api/revise to apply a natural-language change to the current site, adding a new version. */
  revise: (instruction: string, lang: Lang) => Promise<void>;
  reset: () => void;
  /** Full version history — also doubles as "prompt history": each entry's `label` is what was typed to produce it. */
  history: HistoryEntry[];
  historyIndex: number;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  /** Jump directly to any version by index, not just one step at a time. */
  goToVersion: (index: number) => void;
}

/**
 * Thin request-lifecycle layer over `useVersionHistory<GeneratedSite>`:
 * `generate()`/`revise()` call the API and, on success, push a version;
 * undo/redo/goToVersion are the history hook's own functions, exposed
 * directly with no extra logic here. Splitting these two concerns (see
 * ARCHITECTURE notes in useVersionHistory.ts) means the history state
 * machine can be reasoned about independently of network mocking.
 *
 * Also cancels any in-flight generate()/revise() request when a new one
 * starts (e.g. clicking two Quick Actions back-to-back), so a slower,
 * older response can never resolve after a newer one and overwrite it.
 */
export function useSiteGenerator(): UseSiteGeneratorResult {
  const [status, setStatus] = useState<GeneratorStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const versionHistory = useVersionHistory<GeneratedSite>();
  const abortRef = useRef<AbortController | null>(null);

  const site = versionHistory.current;

  const generate = useCallback(
    async (prompt: string, mode: ComposerMode, lang: Lang) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setStatus("loading");
      setErrorMessage(null);

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, mode, lang }),
          signal: controller.signal,
        });
        const data = (await res.json()) as GenerateResponseBody;
        if (controller.signal.aborted) return;

        if (data.status === "ok" && data.site) {
          versionHistory.restart(data.site, prompt);
          setStatus("result");
        } else {
          setStatus("error");
          setErrorMessage(data.message ?? null);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        setStatus("error");
        setErrorMessage(error instanceof Error ? error.message : null);
      }
    },
    [versionHistory]
  );

  const revise = useCallback(
    async (instruction: string, lang: Lang) => {
      if (!site) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setStatus("loading");
      setErrorMessage(null);

      try {
        const res = await fetch("/api/revise", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ site, instruction, lang }),
          signal: controller.signal,
        });
        const data = (await res.json()) as ReviseResponseBody;
        if (controller.signal.aborted) return;

        if (data.status === "ok" && data.site) {
          versionHistory.push(data.site, instruction);
          setStatus("result");
        } else {
          setStatus("error");
          setErrorMessage(data.message ?? null);
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        setStatus("error");
        setErrorMessage(error instanceof Error ? error.message : null);
      }
    },
    [site, versionHistory]
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setStatus("idle");
    setErrorMessage(null);
    versionHistory.clear();
  }, [versionHistory]);

  return useMemo(
    () => ({
      status,
      site,
      errorMessage,
      generate,
      revise,
      reset,
      history: versionHistory.history,
      historyIndex: versionHistory.index,
      canUndo: versionHistory.canUndo,
      canRedo: versionHistory.canRedo,
      undo: versionHistory.undo,
      redo: versionHistory.redo,
      goToVersion: versionHistory.goTo,
    }),
    [status, site, errorMessage, generate, revise, reset, versionHistory]
  );
}
