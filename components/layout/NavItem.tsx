"use client";

import type { ComponentType, SVGProps } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { NavLinkData, NavIconKey } from "@/types";
import {
  WhitelabelIcon,
  ClientsIcon,
  BillingIcon,
  ProjectsIcon,
  OutreachIcon,
  CreditIcon,
  CommunityIcon,
  LinkIcon,
} from "@/components/icons";

const ICON_MAP: Record<NavIconKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  whitelabel: WhitelabelIcon,
  clients: ClientsIcon,
  billing: BillingIcon,
  projects: ProjectsIcon,
  outreach: OutreachIcon,
  credits: CreditIcon,
  community: CommunityIcon,
  affiliate: LinkIcon,
};

export function NavItem({ item }: { item: NavLinkData }) {
  const { t } = useLanguage();
  const Icon = ICON_MAP[item.icon];

  return (
    <li>
      <a href="#" className={cn(item.active && "is-active")}>
        <Icon />
        <span>{t(item.labelKey)}</span>
        {item.badgeKey && <span className="navlist__badge">{t(item.badgeKey)}</span>}
      </a>
    </li>
  );
}
