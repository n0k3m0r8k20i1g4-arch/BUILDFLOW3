"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Category, TranslationDict } from "@/types";
import { cn } from "@/lib/utils";

const CHIPS: Array<{ id: Category; labelKey: keyof TranslationDict }> = [
  { id: "all", labelKey: "chip_all" },
  { id: "new", labelKey: "chip_new" },
  { id: "popular", labelKey: "chip_popular" },
  { id: "realestate", labelKey: "chip_realestate" },
  { id: "pro", labelKey: "chip_pro" },
  { id: "ecommerce", labelKey: "chip_ecommerce" },
];

interface FilterChipsProps {
  active: Category;
  onChange: (category: Category) => void;
}

export function FilterChips({ active, onChange }: FilterChipsProps) {
  const { t } = useLanguage();

  return (
    <>
      {CHIPS.map((chip) => (
        <button
          key={chip.id}
          type="button"
          className={cn("chip", active === chip.id && "is-active")}
          onClick={() => onChange(chip.id)}
        >
          {t(chip.labelKey)}
        </button>
      ))}
    </>
  );
}
