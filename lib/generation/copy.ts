import type { Lang } from "@/types";
import type { Mood, SiteCategory } from "./types";

/** The word for "your business" used when no name could be extracted from the prompt. */
export const FALLBACK_NAME: Record<Lang, string> = {
  ja: "あなたのビジネス",
  en: "Your Business",
  zh: "你的品牌",
  ko: "당신의 비즈니스",
};

/** What each detected category is called, per language — dropped into headings/body copy. */
export const CATEGORY_NOUNS: Record<SiteCategory, Record<Lang, string>> = {
  craft: { ja: "工房", en: "studio", zh: "工作室", ko: "공방" },
  cafe: { ja: "カフェ", en: "café", zh: "咖啡馆", ko: "카페" },
  architecture: { ja: "設計事務所", en: "studio", zh: "设计事务所", ko: "스튜디오" },
  wellness: { ja: "サロン", en: "salon", zh: "沙龙", ko: "살롱" },
  shop: { ja: "ショップ", en: "shop", zh: "商店", ko: "숍" },
  generic: { ja: "ウェブサイト", en: "business", zh: "品牌", ko: "비즈니스" },
};

/** The default mood assumed for a category when the prompt itself doesn't mention one. */
export const DEFAULT_MOOD: Record<SiteCategory, Mood> = {
  craft: "calm",
  cafe: "warm",
  architecture: "elegant",
  wellness: "calm",
  shop: "playful",
  generic: "calm",
};

export const MOOD_WORDS: Record<Lang, Record<Mood, string>> = {
  ja: { calm: "落ち着いた", warm: "温かみのある", elegant: "上品な", playful: "楽しい" },
  en: { calm: "calm", warm: "warm", elegant: "elegant", playful: "playful" },
  zh: { calm: "沉稳", warm: "温暖", elegant: "优雅", playful: "活泼" },
  ko: { calm: "차분한", warm: "따뜻한", elegant: "고급스러운", playful: "발랄한" },
};

export const MOOD_LABELS: Record<Lang, Record<Mood, string>> = {
  ja: { calm: "落ち着き", warm: "温かみ", elegant: "上品", playful: "遊び心" },
  en: { calm: "Calm", warm: "Warm", elegant: "Elegant", playful: "Playful" },
  zh: { calm: "沉稳", warm: "温暖", elegant: "优雅", playful: "活泼" },
  ko: { calm: "차분함", warm: "따뜻함", elegant: "고급스러움", playful: "발랄함" },
};

export interface NavLabels {
  home: string;
  about: string;
  services: string;
  gallery: string;
  contact: string;
}

export const NAV_LABELS: Record<Lang, NavLabels> = {
  ja: { home: "ホーム", about: "私たちについて", services: "サービス", gallery: "ギャラリー", contact: "お問い合わせ" },
  en: { home: "Home", about: "About", services: "Services", gallery: "Gallery", contact: "Contact" },
  zh: { home: "首页", about: "关于我们", services: "服务", gallery: "作品展示", contact: "联系我们" },
  ko: { home: "홈", about: "소개", services: "서비스", gallery: "갤러리", contact: "문의하기" },
};

export const CTA_LABEL: Record<Lang, string> = {
  ja: "詳しく見る",
  en: "Learn more",
  zh: "了解更多",
  ko: "자세히 보기",
};

export const RIGHTS_RESERVED: Record<Lang, string> = {
  ja: "全ての権利を保有します。",
  en: "All rights reserved.",
  zh: "版权所有。",
  ko: "모든 권리 보유.",
};

export function heroHeading(lang: Lang, siteName: string, noun: string): string {
  switch (lang) {
    case "ja":
      return `${siteName} — ${noun}へようこそ`;
    case "zh":
      return `欢迎来到${siteName}`;
    case "ko":
      return `${siteName}에 오신 것을 환영합니다`;
    default:
      return `Welcome to ${siteName}`;
  }
}

export function heroBody(lang: Lang, moodWord: string, noun: string): string {
  switch (lang) {
    case "ja":
      return `${moodWord}雰囲気の${noun}です。ひとつひとつを丁寧に、心を込めてお届けします。`;
    case "zh":
      return `这是一家${moodWord}的${noun},用心呈现每一个细节。`;
    case "ko":
      return `${moodWord} 분위기의 ${noun}입니다. 세심하게 정성을 다해 준비했습니다.`;
    default:
      return `A ${moodWord} ${noun}, crafted with care in every detail.`;
  }
}

export function aboutBody(lang: Lang, noun: string): string {
  switch (lang) {
    case "ja":
      return `私たちは${noun}です。お客様に寄り添いながら、丁寧なものづくり・おもてなしを大切にしています。`;
    case "zh":
      return `我们是一家${noun},在每一个细节中都用心呈现品质与关怀。`;
    case "ko":
      return `저희는 ${noun}입니다. 모든 과정에서 정성과 품질을 소중히 여깁니다.`;
    default:
      return `We are a ${noun} dedicated to quality and care in everything we do.`;
  }
}

export function servicesBody(lang: Lang): string {
  switch (lang) {
    case "ja":
      return "お客様のご要望に合わせて、いくつかのプランをご用意しています。";
    case "zh":
      return "我们提供多种服务方案,满足不同需求。";
    case "ko":
      return "고객님의 필요에 맞춰 다양한 플랜을 준비했습니다.";
    default:
      return "A few ways to work with us, tailored to what you need.";
  }
}

export function serviceItems(lang: Lang): string[] {
  switch (lang) {
    case "ja":
      return ["ベーシックプラン", "スタンダードプラン", "プレミアムプラン"];
    case "zh":
      return ["基础方案", "标准方案", "高级方案"];
    case "ko":
      return ["베이직 플랜", "스탠다드 플랜", "프리미엄 플랜"];
    default:
      return ["Starter", "Standard", "Premium"];
  }
}

export function galleryBody(lang: Lang): string {
  switch (lang) {
    case "ja":
      return "これまでの取り組みの一部をご紹介します。";
    case "zh":
      return "这里展示了我们近期的部分作品。";
    case "ko":
      return "최근 작업물 일부를 소개합니다.";
    default:
      return "A glimpse of our recent work.";
  }
}

export function contactBody(lang: Lang): string {
  switch (lang) {
    case "ja":
      return "ご質問やご相談は、お気軽にお問い合わせください。";
    case "zh":
      return "如有任何问题,欢迎随时与我们联系。";
    case "ko":
      return "궁금한 점이 있으시면 언제든 문의해 주세요.";
    default:
      return "Have a question? We'd love to hear from you.";
  }
}

export function contactFormLabels(lang: Lang): { name: string; email: string; message: string; send: string } {
  switch (lang) {
    case "ja":
      return { name: "お名前", email: "メールアドレス", message: "メッセージ", send: "送信する" };
    case "zh":
      return { name: "姓名", email: "邮箱", message: "留言", send: "发送" };
    case "ko":
      return { name: "이름", email: "이메일", message: "메시지", send: "보내기" };
    default:
      return { name: "Name", email: "Email", message: "Message", send: "Send" };
  }
}
