import type { Lang } from "@/types";
import type { Palette } from "./palettes";
import type { Mood } from "./types";
import {
  aboutBody,
  contactBody,
  contactFormLabels,
  CTA_LABEL,
  FALLBACK_NAME,
  galleryBody,
  heroBody,
  heroHeading,
  MOOD_WORDS,
  NAV_LABELS,
  RIGHTS_RESERVED,
  serviceItems,
  servicesBody,
} from "./copy";

export interface ContentSection {
  id: "about" | "services" | "gallery" | "contact";
  label: string;
  heading: string;
  body: string;
  items?: string[];
}

export interface SiteContent {
  lang: Lang;
  siteName: string;
  navHome: string;
  heroHeading: string;
  heroBody: string;
  ctaLabel: string;
  sections: ContentSection[];
  contactForm: { name: string; email: string; message: string; send: string };
  rightsReserved: string;
  palette: Palette;
}

interface BuildContentInput {
  lang: Lang;
  siteName: string | null;
  noun: string;
  mood: Mood;
  palette: Palette;
}

export function buildContent({ lang, siteName, noun, mood, palette }: BuildContentInput): SiteContent {
  const name = siteName?.trim() || FALLBACK_NAME[lang];
  const nav = NAV_LABELS[lang];
  const moodWord = MOOD_WORDS[lang][mood];

  const sections: ContentSection[] = [
    { id: "about", label: nav.about, heading: nav.about, body: aboutBody(lang, noun) },
    {
      id: "services",
      label: nav.services,
      heading: nav.services,
      body: servicesBody(lang),
      items: serviceItems(lang),
    },
    { id: "gallery", label: nav.gallery, heading: nav.gallery, body: galleryBody(lang) },
    { id: "contact", label: nav.contact, heading: nav.contact, body: contactBody(lang) },
  ];

  return {
    lang,
    siteName: name,
    navHome: nav.home,
    heroHeading: heroHeading(lang, name, noun),
    heroBody: heroBody(lang, moodWord, noun),
    ctaLabel: CTA_LABEL[lang],
    sections,
    contactForm: contactFormLabels(lang),
    rightsReserved: RIGHTS_RESERVED[lang],
    palette,
  };
}
