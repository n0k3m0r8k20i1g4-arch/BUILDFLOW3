import type { Lang, TranslationDict } from "@/types";
import { ja } from "./ja";
import { en } from "./en";
import { zh } from "./zh";
import { ko } from "./ko";

/**
 * All UI copy for every supported language, one file per language
 * (lib/i18n/translations/{ja,en,zh,ko}.ts).
 *
 * Why split (this used to be one 580-line file): every language literal
 * is still typed as `TranslationDict`, so TypeScript *already* fully
 * enforces "no missing/extra key" at compile time — that part was never
 * actually at risk. What the single-file version got wrong twice in
 * practice was a plain **syntax** error (an unescaped quote inside one
 * language's string), which breaks the whole file — with 4 languages
 * interleaved in one file, that's harder to spot and touches languages
 * that weren't even being edited. Splitting isolates the blast radius:
 * a mistake in zh.ts can't break ja/en/ko, and each file is small enough
 * to review in full.
 *
 * To add a language:
 *  1. Add its code to `Lang` in types/index.ts.
 *  2. Add `lib/i18n/translations/<code>.ts` exporting a `TranslationDict`
 *     with every key filled in — TypeScript errors on anything missing.
 *  3. Import and register it below, and add a label in `LANG_LABELS`.
 */
export const translations: Record<Lang, TranslationDict> = { ja, en, zh, ko };

export const SUPPORTED_LANGS: Lang[] = ["ja", "en", "zh", "ko"];

export const LANG_LABELS: Record<Lang, string> = {
  ja: "日本語",
  en: "English",
  zh: "中文",
  ko: "한국어",
};

const PLACEHOLDER_PATTERN = /\{[a-zA-Z]+\}/g;

function extractPlaceholders(value: string): string[] {
  return (value.match(PLACEHOLDER_PATTERN) ?? []).sort();
}

/**
 * Structural typing can't catch this: a key like `history_label` embeds
 * `{current}`/`{total}` tokens that calling code does a manual
 * `.replace()` on (see ReviseBar.tsx). If a translator drops a token
 * while localizing, TypeScript sees a perfectly valid `string` either
 * way — only a runtime scan of the actual text can catch it. Runs once,
 * dev-only, and only warns (never throws) so a mismatch can't take
 * production down.
 */
function checkPlaceholderConsistency(): void {
  const baseline = SUPPORTED_LANGS[0];
  const baselineDict = translations[baseline];

  for (const key of Object.keys(baselineDict) as Array<keyof TranslationDict>) {
    const baselineValue = baselineDict[key];
    if (typeof baselineValue !== "string") continue;
    const baselineTokens = extractPlaceholders(baselineValue);
    if (baselineTokens.length === 0) continue;

    for (const lang of SUPPORTED_LANGS.slice(1)) {
      const value = translations[lang][key];
      if (typeof value !== "string") continue;
      const tokens = extractPlaceholders(value);
      if (tokens.join(",") !== baselineTokens.join(",")) {
        // eslint-disable-next-line no-console
        console.warn(
          `[i18n] "${String(key)}" placeholder mismatch: ${baseline}=${baselineTokens.join("/")} vs ${lang}=${tokens.join("/")}`
        );
      }
    }
  }
}

if (process.env.NODE_ENV !== "production") {
  checkPlaceholderConsistency();
}
