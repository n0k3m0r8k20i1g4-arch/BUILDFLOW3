"use client";

import { Logo } from "@/components/ui/Logo";
import { CloseIcon, PlusCircleIcon, CreditClockIcon } from "@/components/icons";
import { NavItem } from "./NavItem";
import { primaryNav, secondaryNav } from "@/lib/data/nav";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useLanguage();

  return (
    <aside className={cn("sidebar", isOpen && "is-open")}>
      <div className="sidebar__brand">
        <Logo size={30} />
        <span className="sidebar__brand-name">Buildflow</span>
        <span className="sidebar__pill">{t("brand_pill")}</span>
        <button type="button" className="sidebar__close" onClick={onClose} aria-label={t("aria_close")}>
          <CloseIcon />
        </button>
      </div>

      <button type="button" className="sidebar__cta">
        <PlusCircleIcon />
        <span>{t("nav_new_site")}</span>
      </button>

      <ul className="navlist">
        {primaryNav.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="sidebar__spacer" />
      <div className="sidebar__divider" />

      <ul className="navlist">
        {secondaryNav.map((item) => (
          <NavItem key={item.id} item={item} />
        ))}
      </ul>

      <div className="sidebar__credit">
        <CreditClockIcon />
        <span>{t("sidebar_credit_label")}</span> <b>1,480</b>
      </div>

      <div className="sidebar__user">
        <div className="sidebar__avatar">悠</div>
        <div>
          <div className="sidebar__user-name">田中 悠真</div>
          <div className="sidebar__user-id">0x3f2A—9dE1</div>
        </div>
      </div>
    </aside>
  );
}
