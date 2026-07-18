import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Fraunces,
  Inter,
  Noto_Sans_KR,
  Noto_Sans_SC,
  Zen_Kaku_Gothic_New,
  Zen_Old_Mincho,
} from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { CommandBarProvider } from "@/lib/commands/CommandBarContext";
import "@/styles/globals.css";

// Each font is exposed as a CSS variable and consumed in styles/globals.css
// (--ff-display / --ff-body / --ff-latin), so the actual font-family
// assignment lives in one place instead of being repeated per component.
const zenOldMincho = Zen_Old_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zen-old-mincho",
  display: "swap",
});

const zenKakuGothic = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zen-kaku-gothic",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-sc",
  display: "swap",
});

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-kr",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Buildflow — Build a website in minutes",
  description: "Describe your idea and let AI take your website from draft to launch.",
  icons: {
    icon: "/assets/logo.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ja"
      className={[
        zenOldMincho.variable,
        zenKakuGothic.variable,
        fraunces.variable,
        notoSansSC.variable,
        notoSansKR.variable,
        inter.variable,
      ].join(" ")}
    >
      <body>
        <LanguageProvider>
          <CommandBarProvider>{children}</CommandBarProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
