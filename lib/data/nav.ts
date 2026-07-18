import type { NavLinkData } from "@/types";

/**
 * Sidebar navigation content, split the same way as the visual design:
 * a primary block near the top and a secondary block above the user card.
 * Add/remove links here rather than editing Sidebar.tsx directly.
 */
export const primaryNav: NavLinkData[] = [
  { id: "whitelabel", labelKey: "nav_whitelabel", icon: "whitelabel", active: true },
  { id: "clients", labelKey: "nav_clients", icon: "clients" },
  { id: "billing", labelKey: "nav_billing", icon: "billing", badgeKey: "nav_billing_badge" },
  { id: "projects", labelKey: "nav_projects", icon: "projects" },
];

export const secondaryNav: NavLinkData[] = [
  { id: "outreach", labelKey: "nav_outreach", icon: "outreach", badgeKey: "nav_outreach_badge" },
  { id: "credits", labelKey: "nav_credits_label", icon: "credits" },
  { id: "community", labelKey: "nav_community", icon: "community" },
  { id: "affiliate", labelKey: "nav_affiliate", icon: "affiliate" },
];
