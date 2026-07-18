"use client";

import { HamburgerIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export function MobileToggle({ onOpen }: { onOpen: () => void }) {
  const { t } = useLanguage();

  return (
    <button type="button" className="mobile-toggle" onClick={onOpen} aria-label={t("aria_menu")}>
      <HamburgerIcon />
    </button>
  );
}
