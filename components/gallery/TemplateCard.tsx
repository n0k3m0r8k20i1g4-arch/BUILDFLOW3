"use client";

import { PlayIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { TemplateCardData, TemplateArt } from "@/types";

const ART_CLASS: Record<TemplateArt, string> = {
  geo: "art-geo",
  serif: "art-serif",
  wellness: "art-wellness",
  "3d": "art-3d",
};

/** Renders the decorative gradient art plus any extra shapes for that variant. */
function CardArt({ art }: { art: TemplateArt }) {
  const className = `card__art ${ART_CLASS[art]}`;

  switch (art) {
    case "serif":
      return (
        <div className={className}>
          <div className="swatch two" />
          <div className="swatch" />
        </div>
      );
    case "wellness":
      return (
        <div className={className}>
          <div className="orb" />
        </div>
      );
    case "3d":
      return (
        <div className={className}>
          <div className="blob" />
        </div>
      );
    default:
      return <div className={className} />;
  }
}

export function TemplateCard({ template }: { template: TemplateCardData }) {
  const { t } = useLanguage();

  return (
    <div className="card">
      <CardArt art={template.art} />
      <div className="card__badge">
        <PlayIcon />
      </div>
      <div className="card__overlay">
        <button type="button" className="ghost">
          {t("overlay_preview")}
        </button>
        <button type="button" className="primary">
          {t("overlay_use")}
        </button>
      </div>
      <div className="card__label">
        <div className="card__title">{template.title}</div>
        <div className="card__meta">{t(template.metaKey)}</div>
      </div>
    </div>
  );
}
