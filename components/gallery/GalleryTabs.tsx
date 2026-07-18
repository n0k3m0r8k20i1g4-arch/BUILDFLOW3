"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationDict } from "@/types";
import { cn } from "@/lib/utils";

const TABS: Array<keyof TranslationDict> = ["gallery_tab_templates", "gallery_tab_effects"];

export function GalleryTabs() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  return (
    <div className="gallery__tabs">
      {TABS.map((key, i) => (
        <button
          key={key}
          type="button"
          className={cn("gallery__tab", active === i && "is-active")}
          onClick={() => setActive(i)}
        >
          {t(key)}
        </button>
      ))}
    </div>
  );
}
