"use client";

import { useId } from "react";

interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * The "bf" monogram: two building-silhouette bars plus a flowing gold
 * ribbon, on a navy rounded-square badge. Used small in the sidebar and
 * large in the hero — gradient ids are namespaced with useId() so both
 * instances can safely exist in the DOM at once.
 */
export function Logo({ size = 30, className }: LogoProps) {
  const uid = useId();
  const bgId = `logo-bg-${uid}`;
  const ribbonId = `logo-ribbon-${uid}`;

  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx={size >= 48 ? 13 : 12} fill={`url(#${bgId})`} />
      <rect x="12" y="14" width="7" height="24" rx="2" fill="#EDEBFF" opacity="0.92" />
      <rect x="23" y="8" width="7" height="30" rx="2" fill="#EDEBFF" opacity="0.62" />
      <path
        d="M6 34C14 30 18 20 34 10"
        stroke={`url(#${ribbonId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="48" y2="48">
          <stop offset="0" stopColor="#1C2A5E" />
          <stop offset="1" stopColor="#0B1226" />
        </linearGradient>
        <linearGradient id={ribbonId} x1="6" y1="34" x2="34" y2="10">
          <stop offset="0" stopColor="#D4A657" />
          <stop offset="1" stopColor="#F3D99B" />
        </linearGradient>
      </defs>
    </svg>
  );
}
