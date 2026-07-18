"use client";

import { useMemo, useRef, useState } from "react";
import { ComposerTabs } from "./ComposerTabs";
import { PromptCoach } from "./PromptCoach";
import { IconButton } from "@/components/ui/IconButton";
import { SlidersIcon, MicIcon, PlusIcon, ArrowUpIcon, PencilIcon } from "@/components/icons";
import { useTypewriter } from "@/lib/hooks/useTypewriter";
import { useVoiceInput } from "@/lib/hooks/useVoiceInput";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useRegisterCommands } from "@/lib/commands/CommandBarContext";
import { optimizePrompt } from "@/lib/generation/promptOptimizer";
import type { ComposerMode } from "@/types";
import { cn } from "@/lib/utils";

interface ComposerProps {
  onGenerate: (prompt: string, mode: ComposerMode) => void;
  isBusy: boolean;
}

export function Composer({ onGenerate, isBusy }: ComposerProps) {
  const { t, dict, lang } = useLanguage();
  const [value, setValue] = useState("");
  const [mode, setMode] = useState<ComposerMode>("scratch");
  const [coachOpen, setCoachOpen] = useState(false);
  const placeholder = useTypewriter(dict.typewriter_lines);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Progressive enhancement: does nothing on browsers without SpeechRecognition.
  const voice = useVoiceInput(lang, (transcript) => {
    setValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
  });

  const composerCommands = useMemo(
    () => [
      {
        id: "focus-composer",
        label: t("cmd_focus_composer"),
        group: t("cmd_group_navigate"),
        icon: PencilIcon,
        run: () => textareaRef.current?.focus(),
      },
    ],
    [t]
  );
  useRegisterCommands(composerCommands);

  function handleSend() {
    if (isBusy) return;
    onGenerate(value, mode);
    setValue("");
    setCoachOpen(false);
  }

  function handleOptimize() {
    setValue((prev) => optimizePrompt(prev, lang));
  }

  return (
    <div className="composer">
      <ComposerTabs active={mode} onChange={setMode} />
      <div className="composer__box">
        <textarea
          ref={textareaRef}
          className="composer__input"
          rows={3}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        {coachOpen && (
          <PromptCoach
            currentValue={value}
            onApply={(composed) => setValue(composed)}
            onClose={() => setCoachOpen(false)}
          />
        )}

        <div className="composer__actions">
          <IconButton
            aria-label={t("coach_open")}
            aria-pressed={coachOpen}
            onClick={() => setCoachOpen((open) => !open)}
            className={cn(coachOpen && "is-active")}
          >
            <SlidersIcon />
          </IconButton>
          <div className="composer__actions-right">
            <button type="button" className="composer__optimize" onClick={handleOptimize} disabled={!value.trim()}>
              {t("coach_optimize")}
            </button>
            <IconButton
              aria-label={t("aria_mic")}
              aria-pressed={voice.isListening}
              onClick={voice.isSupported ? voice.toggle : undefined}
              className={cn(voice.isListening && "is-listening")}
            >
              <MicIcon />
            </IconButton>
            <IconButton aria-label={t("aria_attach")}>
              <PlusIcon />
            </IconButton>
            <IconButton
              variant="send"
              aria-label={t("aria_generate")}
              onClick={handleSend}
              disabled={isBusy}
              className={cn(isBusy && "is-busy")}
            >
              <ArrowUpIcon />
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  );
}
