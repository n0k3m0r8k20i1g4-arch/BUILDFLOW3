"use client";

import { useDemoCycle } from "@/lib/hooks/useDemoCycle";
import { DemoPreview } from "@/components/hero/DemoPreview";
import { LoadingPreview } from "./LoadingPreview";
import { ErrorPreview } from "./ErrorPreview";
import { ResultView } from "./ResultView";
import type { UseSiteGeneratorResult } from "@/lib/hooks/useSiteGenerator";

/**
 * The right-hand panel in the hero.
 *
 *  - Once `generator.site` exists, always renders `ResultView` — the
 *    real generated site, its Preview/Structure/Design/HTML/CSS/JS/React
 *    tabs, and the "revise" chat bar — even while a revision request is
 *    in flight or just failed (ResultView shows that inline instead of
 *    the whole panel disappearing).
 *  - Before any site exists: the idle auto-cycling mini browser
 *    (DemoPreview), a loading shimmer while the first generation is in
 *    flight, or an error message if it failed.
 */
export function PreviewPanel({ generator }: { generator: UseSiteGeneratorResult }) {
  const demo = useDemoCycle(generator.status === "idle" && !generator.site);

  // Once a site exists, keep showing it (and its revise bar) even while a
  // revision is in flight or just failed — losing the whole view every
  // time the user asks for a tweak would defeat the point of "continuous
  // improvement" chat. ResultView itself reflects generator.status for
  // its own busy/error state.
  if (generator.site) {
    return <ResultView generator={generator} />;
  }

  switch (generator.status) {
    case "loading":
      return <LoadingPreview />;
    case "error":
      return <ErrorPreview message={generator.errorMessage} />;
    default:
      return <DemoPreview demo={demo} />;
  }
}
