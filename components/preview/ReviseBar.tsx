"use client";

import { useState } from "react";
import { ArrowUpIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface ReviseBarProps {
  onRevise: (instruction: string) => void;
  isBusy: boolean;
  errorMessage: string | null;
  historyIndex: number;
  historyLength: number;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  isHistoryPanelOpen: boolean;
  onToggleHistoryPanel: () => void;
}

/**
 * BuildFlow's answer to "AIによる継続的な改善" — the single most
 * differentiating feature called out in the product report: a small
 * always-visible instruction box under the result tabs. Typing "もっと
 * 高級感に" and sending calls the same /api/revise endpoint regardless of
 * which provider (local/anthropic/openai/gemini) is active.
 */
export function ReviseBar({
  onRevise,
  isBusy,
  errorMessage,
  historyIndex,
  historyLength,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  isHistoryPanelOpen,
  onToggleHistoryPanel,
}: ReviseBarProps) {
  const { t } = useLanguage();
  const [value, setValue] = useState("");

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || isBusy) return;
    onRevise(trimmed);
    setValue("");
  }

  const historyLabel = t("history_label")
    .replace("{current}", String(historyIndex + 1))
    .replace("{total}", String(historyLength));

  return (
    <div className="revisebar">
      <div className="revisebar__row">
        <input
          className="revisebar__input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t("revise_placeholder")}
          disabled={isBusy}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              handleSend();
            }
          }}
        />
        <button
          type="button"
          className={cn("revisebar__send", isBusy && "is-busy")}
          onClick={handleSend}
          disabled={isBusy || !value.trim()}
          aria-label={t("aria_generate")}
        >
          <ArrowUpIcon />
        </button>
      </div>

      <div className="revisebar__meta">
        {historyLength > 1 && (
          <div className="revisebar__history">
            <button type="button" onClick={onUndo} disabled={!canUndo} aria-label={t("history_undo")}>
              ←
            </button>
            <button
              type="button"
              className="revisebar__history-toggle"
              onClick={onToggleHistoryPanel}
              aria-expanded={isHistoryPanelOpen}
            >
              {historyLabel}
            </button>
            <button type="button" onClick={onRedo} disabled={!canRedo} aria-label={t("history_redo")}>
              →
            </button>
          </div>
        )}
        {isBusy && <span className="revisebar__status">{t("revise_busy")}</span>}
        {!isBusy && errorMessage && <span className="revisebar__status revisebar__status--error">{errorMessage}</span>}
      </div>
    </div>
  );
}
