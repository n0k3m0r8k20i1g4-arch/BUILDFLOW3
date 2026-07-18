import type { SVGProps } from "react";

/**
 * Every icon used across the app, kept in one file so the full icon set is
 * easy to scan and reuse. Each is a plain, stateless SVG wrapper — no
 * "use client" needed on its own, though most are rendered from within
 * Client Components elsewhere in the tree.
 */
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PlusCircleIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.7} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

export function WhitelabelIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M12 3 21 8l-9 5-9-5 9-5Z" />
      <path d="M3 13l9 5 9-5" />
    </svg>
  );
}

export function ClientsIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <circle cx="9" cy="8.4" r="3.2" />
      <path d="M2.4 19.6c0-3.2 2.9-5.4 6.6-5.4s6.6 2.2 6.6 5.4" />
      <circle cx="17" cy="9.2" r="2.3" />
      <path d="M15.6 13.4c2.5.5 4.2 2.1 4.2 4.6" />
    </svg>
  );
}

export function BillingIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M6 3h12v18l-2.2-1.5L14 21l-2-1.5L10 21l-2.2-1.5L6 21V3Z" />
      <path d="M9 8.2h6M9 12h6" />
    </svg>
  );
}

export function ProjectsIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M3 7.2a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.2Z" />
    </svg>
  );
}

export function OutreachIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M3 10.4v3.2h3l7 4V6.4l-7 4H3Z" />
      <path d="M17.2 9a4 4 0 0 1 0 6" />
    </svg>
  );
}

/** Star-in-circle icon used next to the "free credits" nav link. */
export function CreditIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4Z" />
    </svg>
  );
}

/** Clock-style icon used next to the credit balance line at the bottom of the sidebar. */
export function CreditClockIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6v4.8l3 2" />
    </svg>
  );
}

export function CommunityIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <circle cx="7.4" cy="10" r="2.5" />
      <circle cx="16.6" cy="10" r="2.5" />
      <circle cx="12" cy="8" r="2.7" />
      <path d="M2.6 19.6c.3-2.8 2.6-4.6 5.4-4.6M21.4 19.6c-.3-2.8-2.6-4.6-5.4-4.6M6.6 19.6c.3-2.8 2.6-4.6 5.4-4.6s5.1 1.8 5.4 4.6" />
    </svg>
  );
}

/** Used for both the "affiliate" nav item and the composer's "start from link" tab. */
export function LinkIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M9.5 14.5 14.5 9.5" />
      <path d="M10.4 6.8h2a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-1" />
      <path d="M13.6 17.2h-2a4 4 0 0 1-4-4v0a4 4 0 0 1 4-4h1" />
    </svg>
  );
}

export function HelpIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.4a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2-2.4 3.6" />
      <path d="M12 17.2h.01" />
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M6 9.4a6 6 0 0 1 12 0c0 4 1.4 5.4 1.4 5.4H4.6S6 13.4 6 9.4Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

export function HamburgerIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.8} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.8} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** "Start from scratch" composer tab. */
export function PencilIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M4 20h4L18.5 9.5a2 2 0 0 0-4-4L4 16v4Z" />
    </svg>
  );
}

/** "Start from a business card" composer tab. */
export function CardIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2.4" />
      <path d="M3 10h18" />
    </svg>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M4 6h9M18 6h2" />
      <path d="M4 12h4M11 12h9" />
      <path d="M4 18h11M20 18h0" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="7.5" cy="12" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </svg>
  );
}

export function MicIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.6} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={2} {...props}>
      <path d="M12 19V6" />
      <path d="M6 12l6-6 6 6" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.7} {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </svg>
  );
}

/** Small play badge on template cards. */
export function PlayIcon(props: IconProps) {
  return (
    <svg {...base} strokeWidth={1.7} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10.3 8.4v7.2l6-3.6-6-3.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
