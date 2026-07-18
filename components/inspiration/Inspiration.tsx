"use client";

import { InspirationThumb } from "./InspirationThumb";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TranslationDict } from "@/types";

const THUMBS: Array<{ tone: string; labelKey: keyof TranslationDict }> = [
  { tone: "t1", labelKey: "thumb1" },
  { tone: "t2", labelKey: "thumb2" },
  { tone: "t3", labelKey: "thumb3" },
  { tone: "t4", labelKey: "thumb4" },
  { tone: "t5", labelKey: "thumb5" },
  { tone: "t6", labelKey: "thumb6" },
];

export function Inspiration() {
  const { t } = useLanguage();

  return (
    <section className="inspiration">
      <div className="inspiration__head">
        <h2>{t("inspiration_heading")}</h2>
        <span className="sub">{t("inspiration_sub")}</span>
      </div>
      <div className="inspiration__row">
        {THUMBS.map((thumb) => (
          <InspirationThumb key={thumb.tone} tone={thumb.tone} label={t(thumb.labelKey)} />
        ))}
      </div>
    </section>
  );
}
