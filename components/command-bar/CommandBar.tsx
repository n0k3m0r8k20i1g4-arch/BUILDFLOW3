"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useCommandBar } from "@/lib/commands/CommandBarContext";
import { useDismissableOverlay } from "@/lib/hooks/useDismissableOverlay";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SearchIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function CommandBar() {
  const { isOpen, close, commands } = useCommandBar();
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) => {
      const haystack = [command.label, command.group, ...(command.keywords ?? [])]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setHighlighted(0);
    }
  }, [isOpen]);

  useDismissableOverlay(containerRef, { isOpen, onDismiss: close, initialFocusRef: inputRef });

  if (!isOpen) return null;

  function runCommand(index: number) {
    const command = filtered[index];
    if (!command) return;
    command.run();
    close();
  }

  return (
    <div className="cmdbar-overlay">
      <div ref={containerRef} className="cmdbar" role="dialog" aria-modal="true" aria-label={t("cmdbar_open")}>
        <div className="cmdbar__input-row">
          <SearchIcon />
          <input
            ref={inputRef}
            className="cmdbar__input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setHighlighted(0);
            }}
            placeholder={t("cmdbar_placeholder")}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setHighlighted((h) => Math.min(h + 1, filtered.length - 1));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setHighlighted((h) => Math.max(h - 1, 0));
              } else if (event.key === "Enter") {
                event.preventDefault();
                runCommand(highlighted);
              }
            }}
          />
          <kbd className="cmdbar__esc">Esc</kbd>
        </div>

        <div className="cmdbar__list">
          {filtered.length === 0 && <p className="cmdbar__empty">{t("cmdbar_empty")}</p>}
          {filtered.map((command, index) => {
            const Icon = command.icon;
            return (
              <button
                key={command.id}
                type="button"
                className={cn("cmdbar__item", index === highlighted && "is-active")}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => runCommand(index)}
              >
                {Icon && <Icon />}
                <span className="cmdbar__label">{command.label}</span>
                {command.group && <span className="cmdbar__group">{command.group}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
