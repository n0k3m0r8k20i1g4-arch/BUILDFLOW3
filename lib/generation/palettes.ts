import type { SiteCategory, SiteTheme } from "./types";

export interface Palette {
  primary: string;
  primaryDark: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  /** Plain system-font stacks — no external font loading, so the sandboxed preview iframe always renders instantly and reliably. */
  headingFont: string;
  bodyFont: string;
}

export const PALETTES: Record<SiteTheme, Palette> = {
  coral: {
    primary: "#FF7A59",
    primaryDark: "#C65A3E",
    accent: "#FFB199",
    background: "#FFF7F2",
    surface: "#FFFFFF",
    text: "#2B1A12",
    headingFont: "Georgia, 'Noto Serif JP', serif",
    bodyFont: "'Trebuchet MS', 'Hiragino Sans', sans-serif",
  },
  navy: {
    primary: "#1C2A5E",
    primaryDark: "#0B1226",
    accent: "#D4A657",
    background: "#F7F8FC",
    surface: "#FFFFFF",
    text: "#14162B",
    headingFont: "Georgia, 'Times New Roman', serif",
    bodyFont: "'Helvetica Neue', Arial, sans-serif",
  },
  teal: {
    primary: "#2FB6A5",
    primaryDark: "#1F7A6E",
    accent: "#7FE0CF",
    background: "#F3FBF9",
    surface: "#FFFFFF",
    text: "#123B34",
    headingFont: "'Palatino Linotype', 'Hiragino Mincho ProN', serif",
    bodyFont: "'Segoe UI', 'Hiragino Kaku Gothic ProN', sans-serif",
  },
  violet: {
    primary: "#6C63FF",
    primaryDark: "#4B3B8F",
    accent: "#8F7BFF",
    background: "#F5F4FF",
    surface: "#FFFFFF",
    text: "#241A66",
    headingFont: "'Century Gothic', Verdana, sans-serif",
    bodyFont: "Verdana, 'Hiragino Sans', sans-serif",
  },
};

/** Which theme family each detected business category renders in. */
export const CATEGORY_THEME: Record<SiteCategory, SiteTheme> = {
  craft: "coral",
  cafe: "coral",
  architecture: "navy",
  wellness: "teal",
  shop: "violet",
  generic: "navy",
};
