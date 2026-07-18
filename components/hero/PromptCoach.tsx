"use client";

import { useRef, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { MOOD_LABELS, NAV_LABELS } from "@/lib/generation/copy";
import { buildPromptFromCoach, type CoachAnswers } from "@/lib/generation/promptOptimizer";
import type { Mood } from "@/lib/generation/types";
import { useDismissableOverlay } from "@/lib/hooks/useDismissableOverlay";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

const MOODS: Mood[] = ["calm", "warm", "elegant", "playful"];

interface PromptCoachProps {
  currentValue: string;
  onApply: (composedPrompt: string) => void;
  onClose: () => void;
}

/**
 * "AIプロンプト入力をもっと賢くする" (#1 in the report): rather than a
 * multi-turn chat where a model asks follow-up questions one at a time
 * (fragile to build reliably, and slower for the user), this is a
 * compact one-screen form covering the same ground — target audience,
 * mood, pages, animation, SEO — all optional. Answers are composed into
 * rich prompt text via `buildPromptFromCoach` and appended to whatever
 * the user already typed.
 *
 * Composer.tsx only mounts this while its "coach" toggle is on, so the
 * component's own mount lifecycle *is* its open lifecycle — that's why
 * `useDismissableOverlay` is called with a constant `isOpen: true` below.
 */
export function PromptCoach({ currentValue, onApply, onClose }: PromptCoachProps) {
  const { t, lang } = useLanguage();
  const [target, setTarget] = useState("");
  const [mood, setMood] = useState<Mood | null>(null);
  const [pages, setPages] = useState<string[]>([]);
  const [animation, setAnimation] = useState(true);
  const [seo, setSeo] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const targetInputRef = useRef<HTMLInputElement>(null);

  useDismissableOverlay(containerRef, { isOpen: true, onDismiss: onClose, initialFocusRef: targetInputRef });

  const nav = NAV_LABELS[lang];
  const pageOptions = [nav.home, nav.about, nav.services, nav.gallery, nav.contact];

  function togglePage(page: string) {
    setPages((prev) => (prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page]));
  }

  function handleApply() {
    const answers: CoachAnswers = { target: target.trim(), mood, pages, animation, seo };
    onApply(buildPromptFromCoach(currentValue, answers, lang));
    onClose();
  }

  return (
    <div ref={containerRef} className="coach">
      <button type="button" className="coach__close" onClick={onClose} aria-label={t("aria_close")}>
        <CloseIcon />
      </button>

      <div className="coach__field">
        <label className="coach__label">{t("coach_target_label")}</label>
        <input
          ref={targetInputRef}
          className="coach__input"
          value={target}
          onChange={(event) => setTarget(event.target.value)}
          placeholder={t("coach_target_placeholder")}
        />
      </div>

      <div className="coach__field">
        <label className="coach__label">{t("preview_design_mood_label")}</label>
        <div className="coach__chips">
          {MOODS.map((option) => (
            <button
              key={option}
              type="button"
              className={cn("coach__chip", mood === option && "is-active")}
              onClick={() => setMood(mood === option ? null : option)}
            >
              {MOOD_LABELS[lang][option]}
            </button>
          ))}
        </div>
      </div>

      <div className="coach__field">
        <label className="coach__label">{t("coach_pages_label")}</label>
        <div className="coach__chips">
          {pageOptions.map((page) => (
            <button
              key={page}
              type="button"
              className={cn("coach__chip", pages.includes(page) && "is-active")}
              onClick={() => togglePage(page)}
            >
              {page}
            </button>
          ))}
        </div>
      </div>

      <div className="coach__toggles">
        <label className="coach__toggle">
          <input type="checkbox" checked={animation} onChange={(event) => setAnimation(event.target.checked)} />
          <span>{t("coach_animation_label")}</span>
        </label>
        <label className="coach__toggle">
          <input type="checkbox" checked={seo} onChange={(event) => setSeo(event.target.checked)} />
          <span>{t("coach_seo_label")}</span>
        </label>
      </div>

      <button type="button" className="coach__apply" onClick={handleApply}>
        {t("coach_apply")}
      </button>
    </div>
  );
}
