import type { Lang } from "@/types";
import { analyzePrompt } from "./promptAnalysis";
import { CATEGORY_THEME, PALETTES } from "./palettes";
import { CATEGORY_NOUNS, DEFAULT_MOOD } from "./copy";
import { buildContent } from "./buildContent";
import { renderCss, renderHtml, renderJs, renderReact } from "./render";
import type { GeneratedSite } from "./types";

/**
 * Deterministic, dependency-free site generator. Runs entirely on the
 * server with no external API call, so the feature works immediately
 * after `npm install` with zero configuration. See anthropicGenerate.ts
 * for the optional real-model path that supersedes this when an API key
 * is configured.
 */
export function buildSiteFromPrompt(prompt: string, lang: Lang): GeneratedSite {
  const analysis = analyzePrompt(prompt);
  const theme = CATEGORY_THEME[analysis.category];
  const palette = PALETTES[theme];
  const noun = CATEGORY_NOUNS[analysis.category][lang];
  const mood = analysis.mood ?? DEFAULT_MOOD[analysis.category];

  const content = buildContent({
    lang,
    siteName: analysis.siteName,
    noun,
    mood,
    palette,
  });

  const css = renderCss(content);

  return {
    siteName: content.siteName,
    prompt,
    lang,
    pageStructure: content.sections.map((s) => ({ id: s.id, label: s.label })),
    design: {
      theme,
      mood,
      primaryColor: palette.primary,
      accentColor: palette.accent,
      headingFont: palette.headingFont,
      bodyFont: palette.bodyFont,
    },
    html: renderHtml(content),
    css,
    js: renderJs(),
    react: renderReact(content),
    generatedBy: "local",
    generatedAt: new Date().toISOString(),
  };
}
