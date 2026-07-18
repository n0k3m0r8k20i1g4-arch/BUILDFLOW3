import type { Mood, SiteCategory } from "./types";

export interface PromptAnalysis {
  category: SiteCategory;
  /** A name pulled from quotes in the prompt (「」『』"" '' “”), if present. */
  siteName: string | null;
  mood: Mood | null;
}

/**
 * Keyword lists are intentionally multilingual (ja/en/zh/ko) since the
 * composer accepts input in whichever of the 4 supported UI languages the
 * visitor is using — the prompt itself isn't translated before analysis.
 */
const CATEGORY_KEYWORDS: Record<Exclude<SiteCategory, "generic">, string[]> = {
  craft: [
    "陶芸", "工芸", "アトリエ", "手作り", "陶器",
    "pottery", "ceramics", "craft", "atelier", "handmade",
    "陶艺", "工艺", "手工",
    "도자기", "공방", "수제", "도예",
  ],
  cafe: [
    "コーヒー", "カフェ", "焙煎", "レストラン", "飲食店",
    "coffee", "cafe", "café", "restaurant", "roast", "bakery",
    "咖啡", "烘焙", "餐厅", "咖啡馆",
    "원두", "로스팅", "카페", "식당", "베이커리",
  ],
  architecture: [
    "建築", "設計事務所", "ポートフォリオ", "写真家", "デザイン事務所",
    "architecture", "architect", "portfolio", "photographer", "studio",
    "建筑", "作品集", "摄影", "设计事务所",
    "건축", "포트폴리오", "사진", "설계사무소",
  ],
  wellness: [
    "サロン", "ヨガ", "スパ", "ウェルネス", "整体", "エステ",
    "salon", "yoga", "spa", "wellness", "massage",
    "美容", "沙龙", "养生", "瑜伽",
    "살롱", "웰니스", "스파", "요가",
  ],
  shop: [
    "ショップ", "店舗", "オンラインストア", "アパレル",
    "shop", "store", "ecommerce", "e-commerce", "boutique",
    "商店", "网店", "店铺", "服装",
    "쇼핑몰", "매장", "온라인 스토어",
  ],
};

const QUOTE_PATTERNS: RegExp[] = [
  /「([^」]{1,30})」/,
  /『([^』]{1,30})』/,
  /"([^"]{1,30})"/,
  /"([^"]{1,30})"/,
  /'([^']{1,30})'/,
  /'([^']{1,30})'/,
];

const MOOD_KEYWORDS: Array<{ mood: Mood; words: string[] }> = [
  {
    mood: "calm",
    words: ["落ち着", "静か", "シンプル", "calm", "quiet", "minimal", "simple", "沉稳", "安静", "简约", "차분", "고요", "심플"],
  },
  {
    mood: "warm",
    words: ["温か", "親しみ", "warm", "friendly", "cozy", "approachable", "有温度", "温暖", "亲切", "따뜻", "친근"],
  },
  {
    mood: "elegant",
    words: [
      "上品", "エレガント", "高級", "高級感", "ラグジュアリー", "洗練",
      "elegant", "luxury", "luxurious", "premium", "sophisticated",
      "优雅", "高级", "豪华", "奢华",
      "고급스러운", "고급", "우아",
    ],
  },
  {
    mood: "playful",
    words: ["楽し", "ポップ", "元気", "playful", "fun", "energetic", "活泼", "活力", "발랄", "생동감"],
  },
];

export function analyzePrompt(prompt: string): PromptAnalysis {
  const text = prompt ?? "";

  let category: SiteCategory = "generic";
  for (const [cat, words] of Object.entries(CATEGORY_KEYWORDS) as Array<
    [Exclude<SiteCategory, "generic">, string[]]
  >) {
    if (words.some((word) => text.includes(word))) {
      category = cat;
      break;
    }
  }

  let siteName: string | null = null;
  for (const pattern of QUOTE_PATTERNS) {
    const match = text.match(pattern);
    if (match?.[1]?.trim()) {
      siteName = match[1].trim();
      break;
    }
  }

  let mood: Mood | null = null;
  for (const entry of MOOD_KEYWORDS) {
    if (entry.words.some((word) => text.includes(word))) {
      mood = entry.mood;
      break;
    }
  }

  return { category, siteName, mood };
}
