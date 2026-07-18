"use client";

import type { Lang, TranslationDict } from "@/types";
import { LANG_LABELS, SUPPORTED_LANGS } from "@/lib/i18n/translations";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface QuickAction {
  labelKey: keyof TranslationDict;
  instructionKey: keyof TranslationDict;
}

const ACTIONS: QuickAction[] = [
  { labelKey: "quick_dark_mode", instructionKey: "quick_instruction_dark_mode" },
  { labelKey: "quick_add_faq", instructionKey: "quick_instruction_add_faq" },
  { labelKey: "quick_add_pricing", instructionKey: "quick_instruction_add_pricing" },
  { labelKey: "quick_improve_ui", instructionKey: "quick_instruction_improve_ui" },
  { labelKey: "quick_convert_saas", instructionKey: "quick_instruction_convert_saas" },
];

interface QuickActionsProps {
  onRevise: (instruction: string, lang: Lang) => void;
  disabled: boolean;
  currentLang: Lang;
}

/**
 * One-click revise shortcuts — "Dark Mode", "Add FAQ", "Improve UI", ...
 * Every button is just a pre-written instruction fed into the same
 * revise() pipeline `ReviseBar` uses; there's no separate mechanism to
 * maintain. Quality depends on the active provider the same way any
 * revise call does — these work best with a real AI provider configured,
 * since structural edits (adding/removing a whole section) need a model
 * that can read and rewrite the existing HTML, not just the local
 * generator's category/mood re-analysis.
 */
export function QuickActions({ onRevise, disabled, currentLang }: QuickActionsProps) {
  const { t } = useLanguage();
  const translateTargets = SUPPORTED_LANGS.filter((code) => code !== currentLang);

  return (
    <div className="quickactions">
      {ACTIONS.map((action) => (
        <button
          key={action.labelKey}
          type="button"
          disabled={disabled}
          onClick={() => onRevise(t(action.instructionKey), currentLang)}
        >
          {t(action.labelKey)}
        </button>
      ))}
      {translateTargets.map((target) => (
        <button
          key={`translate-${target}`}
          type="button"
          disabled={disabled}
          onClick={() => onRevise(t("quick_instruction_translate"), target)}
        >
          {t("quick_translate_prefix")}
          {LANG_LABELS[target]}
        </button>
      ))}
    </div>
  );
}
