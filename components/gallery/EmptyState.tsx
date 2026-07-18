"use client";

import { SearchIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function EmptyState({ onReset }: { onReset: () => void }) {
  const { t } = useLanguage();

  return (
    <div className="empty">
      <SearchIcon />
      <p>{t("empty_message")}</p>
      <button type="button" onClick={onReset}>
        {t("empty_reset")}
      </button>
    </div>
  );
}
