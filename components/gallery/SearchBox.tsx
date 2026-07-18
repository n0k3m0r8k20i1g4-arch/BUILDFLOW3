"use client";

import { useMemo, useRef } from "react";
import { SearchIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useRegisterCommands } from "@/lib/commands/CommandBarContext";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  const { t } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo(
    () => [
      {
        id: "focus-template-search",
        label: t("cmd_focus_search"),
        group: t("cmd_group_navigate"),
        icon: SearchIcon,
        run: () => inputRef.current?.focus(),
      },
    ],
    [t]
  );
  useRegisterCommands(commands);

  return (
    <div className="gallery__search">
      <SearchIcon />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t("search_placeholder")}
      />
    </div>
  );
}
