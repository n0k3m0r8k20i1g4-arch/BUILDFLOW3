"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { DesignSpec } from "@/lib/generation/types";
import type { TranslationDict } from "@/types";

export function DesignSummary({ design }: { design: DesignSpec }) {
  const { t } = useLanguage();

  const rows: Array<{ labelKey: keyof TranslationDict; value: string; swatch?: string }> = [
    { labelKey: "preview_design_theme_label", value: design.theme },
    { labelKey: "preview_design_mood_label", value: design.mood },
    { labelKey: "preview_design_primary_label", value: design.primaryColor, swatch: design.primaryColor },
    { labelKey: "preview_design_accent_label", value: design.accentColor, swatch: design.accentColor },
    { labelKey: "preview_design_heading_font_label", value: design.headingFont },
    { labelKey: "preview_design_body_font_label", value: design.bodyFont },
  ];

  return (
    <dl className="design-summary">
      {rows.map((row) => (
        <div key={row.labelKey} className="design-summary__row">
          <dt>{t(row.labelKey)}</dt>
          <dd>
            {row.swatch && <span className="design-summary__swatch" style={{ background: row.swatch }} />}
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
