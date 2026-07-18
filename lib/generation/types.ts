import type { Lang } from "@/types";

/**
 * Reuses the same four accent themes already defined in styles/globals.css
 * (see .demo__body[data-theme="..."] and the template gallery's art
 * variants) so a generated site's palette always matches a color family
 * that already exists elsewhere in the product.
 */
export type SiteTheme = "violet" | "coral" | "teal" | "navy";

export type SiteCategory = "craft" | "cafe" | "architecture" | "wellness" | "shop" | "generic";

export type Mood = "calm" | "warm" | "elegant" | "playful";

export interface PageSection {
  id: string;
  label: string;
}

export interface DesignSpec {
  theme: SiteTheme;
  mood: Mood;
  primaryColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
}

/**
 * Which generation provider produced a given site. "local" is the
 * always-available deterministic generator (lib/generation/providers/localProvider.ts);
 * every other value is a real model call (see lib/generation/providers/).
 * Adding a new provider means adding a new id here and a matching file
 * under providers/ — nothing else in the app needs to change, since every
 * provider returns the same GeneratedSite shape.
 */
export type GenerationSource = "local" | "anthropic" | "openai" | "gemini";

/**
 * The full output of one generation: the "page structure" and "design"
 * are kept as structured data (rendered in the Structure tab) in addition
 * to being baked into html/css/js/react — so the UI can show *what* was
 * decided, not just the resulting code.
 */
export interface GeneratedSite {
  siteName: string;
  prompt: string;
  lang: Lang;
  pageStructure: PageSection[];
  design: DesignSpec;
  html: string;
  css: string;
  js: string;
  react: string;
  generatedBy: GenerationSource;
  generatedAt: string;
}
