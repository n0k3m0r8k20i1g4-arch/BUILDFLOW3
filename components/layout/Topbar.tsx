"use client";

import { HelpIcon, BellIcon, SearchIcon } from "@/components/icons";
import { LanguageMenu } from "./LanguageMenu";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useCommandBar } from "@/lib/commands/CommandBarContext";

export function Topbar() {
  const { t } = useLanguage();
  const { open } = useCommandBar();

  return (
    <header className="topbar">
      <button type="button" className="topbar__cmdbar-btn" onClick={open} aria-label={t("cmdbar_open")}>
        <SearchIcon />
        <kbd>⌘K</kbd>
      </button>
      <button type="button" aria-label={t("aria_help")}>
        <HelpIcon />
      </button>
      <button type="button" aria-label={t("aria_notification")}>
        <BellIcon />
      </button>
      <LanguageMenu />
    </header>
  );
}
