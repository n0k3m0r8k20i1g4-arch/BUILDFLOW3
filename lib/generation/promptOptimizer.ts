import type { Lang } from "@/types";
import { CATEGORY_NOUNS, DEFAULT_MOOD, FALLBACK_NAME, MOOD_LABELS, MOOD_WORDS, NAV_LABELS } from "./copy";
import { analyzePrompt } from "./promptAnalysis";
import type { Mood } from "./types";

/**
 * "Prompt Optimizer": takes a short, vague input ("カフェ" / "coffee shop")
 * and expands it into a richer description before generation — the #2
 * item in the "🔴 最優先" list of the product improvement report.
 *
 * This is entirely deterministic (reuses `analyzePrompt` — the same
 * category/mood detection the generator itself uses — plus the existing
 * localized vocabulary in `copy.ts`), so it runs instantly, client-side,
 * with no network round-trip and no API key. It isn't a replacement for
 * a model-based rewrite; it's an honest, always-available baseline that
 * a real provider's `generate()` call still benefits from either way,
 * since a richer prompt gives the deterministic *and* the AI path more
 * to work with.
 */
export function optimizePrompt(rawPrompt: string, lang: Lang): string {
  const trimmed = rawPrompt.trim();
  if (!trimmed) return trimmed;

  const analysis = analyzePrompt(trimmed);
  const category = analysis.category;
  const mood = analysis.mood ?? DEFAULT_MOOD[category];
  const categoryNoun = CATEGORY_NOUNS[category][lang];
  const moodWord = MOOD_WORDS[lang][mood];
  const name = analysis.siteName;
  const nav = NAV_LABELS[lang];
  const pages = [nav.home, nav.about, nav.services, nav.gallery, nav.contact];

  switch (lang) {
    case "ja": {
      const subject = name ? `「${name}」という${categoryNoun}` : `${categoryNoun}`;
      return `${trimmed}\n\n${subject}のウェブサイトを作りたいです。${moodWord}雰囲気に仕上げてください。必要なページ:${pages.join("・")}。`;
    }
    case "zh": {
      const subject = name ? `一个叫"${name}"的${categoryNoun}` : `一个${categoryNoun}`;
      return `${trimmed}\n\n我想为${subject}制作一个网站,风格${moodWord}。需要的页面:${pages.join("、")}。`;
    }
    case "ko": {
      const subject = name ? `'${name}'라는 ${categoryNoun}` : `${categoryNoun}`;
      return `${trimmed}\n\n${subject} 웹사이트를 만들고 싶어요. ${moodWord} 분위기로 만들어주세요. 필요한 페이지: ${pages.join(", ")}.`;
    }
    default: {
      const subject = name ? `a ${categoryNoun} called "${name}"` : `a ${categoryNoun}`;
      const fallback = name ?? FALLBACK_NAME.en;
      return `${trimmed}\n\nCreate a ${moodWord} website for ${subject}. It should feel right for ${fallback} and include these pages: ${pages.join(", ")}.`;
    }
  }
}

export interface CoachAnswers {
  target: string;
  mood: Mood | null;
  /** Already-localized page labels the user checked (e.g. from NAV_LABELS). */
  pages: string[];
  animation: boolean;
  seo: boolean;
}

/**
 * "AIプロンプト入力をもっと賢くする" (#1 in the report): composes the
 * Prompt Coach wizard's structured answers into rich prompt text,
 * appended to whatever the user already typed. Every answer is optional —
 * only the fields the user actually filled in get added.
 */
export function buildPromptFromCoach(base: string, answers: CoachAnswers, lang: Lang): string {
  const lines: string[] = [];
  const moodLabel = answers.mood ? MOOD_LABELS[lang][answers.mood] : null;

  switch (lang) {
    case "ja":
      if (answers.target) lines.push(`ターゲット: ${answers.target}`);
      if (moodLabel) lines.push(`雰囲気: ${moodLabel}`);
      if (answers.pages.length) lines.push(`必要なページ: ${answers.pages.join("・")}`);
      lines.push(`アニメーション: ${answers.animation ? "控えめに使用してください" : "特に不要です"}`);
      lines.push(`SEO: ${answers.seo ? "基本的なSEO対策を行ってください" : "特に不要です"}`);
      break;
    case "zh":
      if (answers.target) lines.push(`目标受众: ${answers.target}`);
      if (moodLabel) lines.push(`氛围: ${moodLabel}`);
      if (answers.pages.length) lines.push(`所需页面: ${answers.pages.join("、")}`);
      lines.push(`动画效果: ${answers.animation ? "请适度使用" : "不需要"}`);
      lines.push(`SEO: ${answers.seo ? "请进行基本的SEO优化" : "不需要"}`);
      break;
    case "ko":
      if (answers.target) lines.push(`타겟: ${answers.target}`);
      if (moodLabel) lines.push(`무드: ${moodLabel}`);
      if (answers.pages.length) lines.push(`필요한 페이지: ${answers.pages.join(", ")}`);
      lines.push(`애니메이션: ${answers.animation ? "적당히 사용해주세요" : "필요 없어요"}`);
      lines.push(`SEO: ${answers.seo ? "기본적인 SEO를 적용해주세요" : "필요 없어요"}`);
      break;
    default:
      if (answers.target) lines.push(`Target audience: ${answers.target}`);
      if (moodLabel) lines.push(`Mood: ${moodLabel}`);
      if (answers.pages.length) lines.push(`Pages needed: ${answers.pages.join(", ")}`);
      lines.push(`Animation: ${answers.animation ? "use it, tastefully" : "not needed"}`);
      lines.push(`SEO: ${answers.seo ? "include basic SEO best practices" : "not needed"}`);
  }

  const trimmedBase = base.trim();
  return trimmedBase ? `${trimmedBase}\n\n${lines.join("\n")}` : lines.join("\n");
}
