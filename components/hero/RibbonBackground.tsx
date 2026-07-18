/**
 * Purely decorative, static SVG — no state or events, so this stays a
 * Server Component. The flowing animation is done in pure CSS
 * (see .ribbon-flow in styles/globals.css) and automatically disabled
 * under prefers-reduced-motion.
 */
export function RibbonBackground() {
  return (
    <svg className="hero__ribbon" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M-60 190 C 220 40, 420 260, 650 120 S 1040 40, 1280 150"
        stroke="url(#ribbon-static)"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M-60 190 C 220 40, 420 260, 650 120 S 1040 40, 1280 150"
        className="ribbon-flow"
        stroke="url(#ribbon-flow)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="1.5 24"
      />
      <defs>
        <linearGradient id="ribbon-static" x1="0" y1="0" x2="1200" y2="0">
          <stop offset="0" stopColor="#D4A657" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#D4A657" stopOpacity="0.45" />
          <stop offset="1" stopColor="#D4A657" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="ribbon-flow" x1="0" y1="0" x2="1200" y2="0">
          <stop offset="0" stopColor="#F3D99B" />
          <stop offset="1" stopColor="#D4A657" />
        </linearGradient>
      </defs>
    </svg>
  );
}
