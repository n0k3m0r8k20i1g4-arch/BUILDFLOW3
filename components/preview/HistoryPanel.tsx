"use client";

import type { HistoryEntry } from "@/lib/hooks/useSiteGenerator";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface HistoryPanelProps {
  history: HistoryEntry[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

/**
 * A clickable list of every version generated this session — each entry
 * labeled with what produced it (the original prompt, or the revise
 * instruction), so this is simultaneously "Version history" (jump to any
 * version, not just one step back/forward) and "Prompt history" (see
 * exactly what was asked for at each step).
 */
export function HistoryPanel({ history, activeIndex, onSelect }: HistoryPanelProps) {
  const { t } = useLanguage();

  return (
    <div className="history-panel">
      <ol>
        {history.map((entry, index) => (
          <li key={entry.timestamp + index}>
            <button
              type="button"
              className={cn("history-panel__item", index === activeIndex && "is-active")}
              onClick={() => onSelect(index)}
            >
              <span className="history-panel__index">{index + 1}</span>
              <span className="history-panel__label">
                {index === 0 ? t("history_entry_initial_prefix") : t("history_entry_revision_prefix")}
                {entry.label}
              </span>
              {index === activeIndex && <span className="history-panel__current">{t("history_panel_current")}</span>}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
