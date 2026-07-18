"use client";

import type { ComponentType, SVGProps } from "react";
import { PencilIcon, LinkIcon, CardIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { ComposerMode, TranslationDict } from "@/types";
import { cn } from "@/lib/utils";

interface Tab {
  id: ComposerMode;
  labelKey: keyof TranslationDict;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const TABS: Tab[] = [
  { id: "scratch", labelKey: "tab_scratch", Icon: PencilIcon },
  { id: "url", labelKey: "tab_url", Icon: LinkIcon },
  { id: "card", labelKey: "tab_card", Icon: CardIcon },
];

interface ComposerTabsProps {
  active: ComposerMode;
  onChange: (mode: ComposerMode) => void;
}

export function ComposerTabs({ active, onChange }: ComposerTabsProps) {
  const { t } = useLanguage();

  return (
    <div className="composer__tabs">
      {TABS.map(({ id, labelKey, Icon }) => (
        <button
          key={id}
          type="button"
          className={cn("composer__tab", active === id && "is-active")}
          onClick={() => onChange(id)}
        >
          <Icon />
          <span>{t(labelKey)}</span>
        </button>
      ))}
    </div>
  );
}
