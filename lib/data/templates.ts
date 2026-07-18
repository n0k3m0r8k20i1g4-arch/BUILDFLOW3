import type { TemplateCardData } from "@/types";

/**
 * Template gallery content. Titles are proper names and stay in English
 * across all languages (like a product name); only the `metaKey` line is
 * translated via TranslationDict.
 *
 * To add a template: add an entry here and a matching `.art-*` rule (plus
 * any decorative child elements) in styles/globals.css / TemplateCard.tsx.
 */
export const templates: TemplateCardData[] = [
  {
    id: "abstract-geometric",
    title: "Abstract Geometric Portfolio",
    metaKey: "card1_meta",
    categories: ["new", "pro"],
    art: "geo",
  },
  {
    id: "elegant-serif",
    title: "Elegant Serif Portfolio",
    metaKey: "card2_meta",
    categories: ["popular", "pro"],
    art: "serif",
  },
  {
    id: "mindful-space",
    title: "Mindful Space",
    metaKey: "card3_meta",
    categories: ["popular", "realestate"],
    art: "wellness",
  },
  {
    id: "playful-3d",
    title: "Playful 3D Studio",
    metaKey: "card4_meta",
    categories: ["new", "ecommerce"],
    art: "3d",
  },
];
