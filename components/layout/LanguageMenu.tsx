"use client";

import { useMemo, useRef, useState } from "react";
import { GlobeIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useClickOutside } from "@/lib/hooks/useClickOutside";
import { useRegisterCommands } from "@/lib/commands/CommandBarContext";
import { SUPPORTED_LANGS, LANG_LABELS } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function LanguageMenu() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => setOpen(false));

  // The same action (switch language) is reachable by clicking here *or*
  // by searching for it in the command bar — both call the same setLang.
  const languageCommands = useMemo(
    () =>
      SUPPORTED_LANGS.map((code) => ({
        id: `lang-${code}`,
        label: LANG_LABELS[code],
        group: t("cmd_group_language"),
        icon: GlobeIcon,
        run: () => setLang(code),
      })),
    [setLang, t]
  );
  useRegisterCommands(languageCommands);

  return (
    <div className="langmenu" ref={ref}>
      <button
        type="button"
        className="langmenu__btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={t("aria_lang")}
        onClick={() => setOpen((o) => !o)}
      >
        <GlobeIcon />
        <span>{lang.toUpperCase()}</span>
      </button>
      <div className={cn("langmenu__list", open && "is-open")}>
        {SUPPORTED_LANGS.map((code) => (
          <button
            key={code}
            type="button"
            className={cn("langmenu__item", lang === code && "is-active")}
            onClick={() => {
              setLang(code);
              setOpen(false);
            }}
          >
            {LANG_LABELS[code]}
          </button>
        ))}
      </div>
    </div>
  );
}
