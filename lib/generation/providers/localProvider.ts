import { buildSiteFromPrompt } from "../buildSite";
import type { GenerationProvider } from "./types";

/**
 * The default provider. Wraps the deterministic generator in
 * lib/generation/buildSite.ts — no network call, no API key, always
 * available. This is what BuildFlow runs on with zero configuration, and
 * what every other provider silently falls back to if it isn't
 * available (see registry.ts's selectProvider).
 */
export const localProvider: GenerationProvider = {
  id: "local",
  displayName: "Local (no API key required)",
  isAvailable: () => true,
  async generate({ prompt, lang }) {
    return buildSiteFromPrompt(prompt, lang);
  },
  async revise({ site, instruction, lang }) {
    // Honest, deterministic revision: re-run the same analyzer (category +
    // mood + name detection) over the original prompt *plus* the new
    // instruction appended. Since analyzePrompt already recognizes mood
    // words like "高級感"/"luxury"/"カジュアル" across ja/en/zh/ko, an
    // instruction like "もっと高級感に" genuinely changes the resulting
    // palette/mood — this isn't a canned animation, the same keyword
    // matching that drives first-time generation drives this too.
    const combinedPrompt = `${site.prompt}\n${instruction}`;
    return buildSiteFromPrompt(combinedPrompt, lang);
  },
};
