import type { ComposerMode, Lang } from "@/types";
import { buildSiteFromPrompt } from "../buildSite";
import { PALETTES } from "../palettes";
import type { GeneratedSite, GenerationSource, Mood, SiteTheme } from "../types";

const VALID_THEMES: SiteTheme[] = ["violet", "coral", "teal", "navy"];
const VALID_MOODS: Mood[] = ["calm", "warm", "elegant", "playful"];

const LANG_NAMES: Record<Lang, string> = {
  ja: "Japanese",
  en: "English",
  zh: "Simplified Chinese",
  ko: "Korean",
};

/**
 * This is the vendor-agnostic contract: any model capable of following
 * plain-language formatting instructions can produce a valid response,
 * regardless of vendor SDK, message format, or response shape. Every
 * provider (Anthropic, OpenAI, Gemini, ...) sends this exact system
 * prompt and hands its raw text reply to `parseGeneratedSections` below —
 * that shared contract is what makes swapping or adding a vendor a
 * one-file change instead of a rewrite.
 */
export function buildGenerationSystemPrompt(lang: Lang): string {
  return `You are the website-generation engine behind "Buildflow", a product that turns a short description into a real, working one-page website.

Respond with ONLY the following five sections, in this exact order, using these exact "### " headers, and nothing else before, between, or after them — no preamble, no closing remarks, no extra markdown title.

### STRUCTURE
A bullet list (lines starting with "- ") naming each section of the page in order, e.g. "- Hero — headline and call to action". Use 4 to 6 sections.

### DESIGN
Exactly these seven lines, each formatted as "key: value" and nothing else:
name: the business/site name, in ${LANG_NAMES[lang]} (invent a fitting one if the description doesn't give one)
theme: one of violet, coral, teal, navy — whichever family best fits the mood
mood: one of calm, warm, elegant, playful
primary: a hex color
accent: a hex color
headingFont: a short CSS font-family stack using only system-safe fonts (no external font loading)
bodyFont: a short CSS font-family stack using only system-safe fonts (no external font loading)

### HTML
A single \`\`\`html fenced code block with ONLY the markup that would go inside <body>...</body> (do not include <html>, <head>, or <body> tags themselves). Use semantic HTML5 and classes the CSS below will style. No external stylesheet, font, icon, or script CDNs.

### CSS
A single \`\`\`css fenced code block: complete, self-contained styles for the HTML above. No external dependencies. Include at least one responsive @media rule. Use the palette from the DESIGN section.

### JS
A single \`\`\`javascript fenced code block: small, safe vanilla JS appropriate to the page (e.g. a mobile nav toggle, smooth scroll, simple client-side form validation). Return an empty code block if no interactivity is needed.

### REACT
A single \`\`\`jsx fenced code block: one self-contained, default-exported React functional component named Site, rendering the same structure with the same className hooks into the same CSS. Import only from "react".

Write all visible page copy (headlines, body text, labels, buttons) in ${LANG_NAMES[lang]}, matching the language of the user's description. Keep the whole response as short as it can be while still being a complete, good-looking, working page.`;
}

export function buildGenerationUserMessage(prompt: string, mode: ComposerMode | undefined): string {
  const hint =
    mode === "url"
      ? "The user would normally paste an existing website's URL in this mode; treat the text below as a description of that site instead."
      : mode === "card"
      ? "The user would normally upload a business card in this mode; treat the text below as the business details extracted from it."
      : "";
  return [hint, `Description:\n${prompt}`].filter(Boolean).join("\n\n");
}

/**
 * Same contract as `buildGenerationSystemPrompt`, reworded for a revision:
 * the model edits an existing site instead of starting from a blank page.
 * Reusing the identical "### STRUCTURE/DESIGN/HTML/CSS/JS/REACT" shape
 * means `parseGeneratedSections` handles both generate and revise
 * responses with no extra code.
 */
export function buildReviseSystemPrompt(lang: Lang): string {
  return `You are the website-generation engine behind "Buildflow". You will be shown a website you previously generated (its structure, design, HTML, CSS, JS and React code) plus a short natural-language instruction for how to change it. Apply ONLY the requested change, keeping everything else as close to the original as reasonably possible.

Respond with ONLY the same five sections as before, in this exact order, using these exact "### " headers, and nothing else before, between, or after them:

### STRUCTURE
### DESIGN
### HTML
### CSS
### JS
### REACT

(Same format as the original generation: STRUCTURE is a bullet list of page sections; DESIGN is exactly the seven "key: value" lines name/theme/mood/primary/accent/headingFont/bodyFont; HTML/CSS/JS/REACT are fenced code blocks in the same shape as before — HTML is body-only markup, CSS and JS are self-contained, REACT is one default-exported component named Site.)

Write all visible page copy in ${LANG_NAMES[lang]}. Keep the response as short as possible while fully applying the requested change.`;
}

export function buildReviseUserMessage(site: GeneratedSite, instruction: string): string {
  return `Current site name: ${site.siteName}
Current design: theme=${site.design.theme}, mood=${site.design.mood}, primary=${site.design.primaryColor}, accent=${site.design.accentColor}

Current HTML:
\`\`\`html
${site.html}
\`\`\`

Current CSS:
\`\`\`css
${site.css}
\`\`\`

Requested change:
${instruction}`;
}

function extractSection(text: string, header: string): string | null {
  const pattern = new RegExp(
    `#{1,3}\\s*${header}[^\\n]*\\n([\\s\\S]*?)(?=\\n#{1,3}\\s*(?:STRUCTURE|DESIGN|HTML|CSS|JS|REACT)\\b|$)`,
    "i"
  );
  const match = text.match(pattern);
  return match ? match[1].trim() : null;
}

function extractFencedCode(section: string | null): string {
  if (!section) return "";
  const match = section.match(/```[^\n]*\n([\s\S]*?)```/);
  return (match ? match[1] : section).trim();
}

function extractBullets(section: string | null): string[] {
  if (!section) return [];
  return section
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("-"))
    .map((line) => line.replace(/^-+\s*/, "").trim())
    .filter(Boolean);
}

function extractKeyValues(section: string | null): Record<string, string> {
  const result: Record<string, string> = {};
  if (!section) return result;
  for (const line of section.split("\n")) {
    const match = line.match(/^\s*[-*]?\s*([a-zA-Z]+)\s*:\s*(.+)$/);
    if (match) {
      result[match[1].toLowerCase()] = match[2].trim().replace(/^["'`]|["'`]$/g, "");
    }
  }
  return result;
}

function slugify(label: string, index: number): string {
  const ascii = label
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return ascii || `section-${index + 1}`;
}

function isHexColor(value: string | undefined): value is string {
  return !!value && /^#[0-9a-fA-F]{3,8}$/.test(value.trim());
}

/**
 * Parses a raw model response (in the section format instructed by
 * `buildGenerationSystemPrompt` / `buildReviseSystemPrompt`) into a
 * `GeneratedSite`. Returns `null` only when the response is unusable
 * (missing HTML or CSS) — every other field falls back to `baseline` if
 * one is given (a revision falling back to the site being revised), or
 * to the deterministic local generator's output for this same prompt
 * otherwise (a first-time generation) — so a partially-malformed
 * response still degrades into something valid instead of failing
 * outright.
 */
export function parseGeneratedSections(
  text: string,
  prompt: string,
  lang: Lang,
  source: GenerationSource,
  baseline?: GeneratedSite
): GeneratedSite | null {
  const fallback = baseline ?? buildSiteFromPrompt(prompt, lang);

  const structureBullets = extractBullets(extractSection(text, "STRUCTURE"));
  const designPairs = extractKeyValues(extractSection(text, "DESIGN"));
  const html = extractFencedCode(extractSection(text, "HTML"));
  const css = extractFencedCode(extractSection(text, "CSS"));
  const js = extractFencedCode(extractSection(text, "JS"));
  const react = extractFencedCode(extractSection(text, "REACT"));

  if (!html || !css) {
    return null;
  }

  const theme: SiteTheme = VALID_THEMES.includes(designPairs.theme as SiteTheme)
    ? (designPairs.theme as SiteTheme)
    : fallback.design.theme;
  const mood: Mood = VALID_MOODS.includes(designPairs.mood as Mood)
    ? (designPairs.mood as Mood)
    : fallback.design.mood;
  const fallbackPalette = PALETTES[theme];

  const pageStructure =
    structureBullets.length > 0
      ? structureBullets.map((label, index) => ({ id: slugify(label, index), label }))
      : fallback.pageStructure;

  return {
    siteName: designPairs.name?.trim() || fallback.siteName,
    prompt,
    lang,
    pageStructure,
    design: {
      theme,
      mood,
      primaryColor: isHexColor(designPairs.primary) ? designPairs.primary : fallbackPalette.primary,
      accentColor: isHexColor(designPairs.accent) ? designPairs.accent : fallbackPalette.accent,
      headingFont: designPairs.headingfont || fallbackPalette.headingFont,
      bodyFont: designPairs.bodyfont || fallbackPalette.bodyFont,
    },
    html,
    css,
    js,
    react: react || fallback.react,
    generatedBy: source,
    generatedAt: new Date().toISOString(),
  };
}
