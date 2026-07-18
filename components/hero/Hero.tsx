"use client";

import { Logo } from "@/components/ui/Logo";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { RibbonBackground } from "./RibbonBackground";
import { Composer } from "./Composer";
import { PreviewPanel } from "@/components/preview/PreviewPanel";
import { useCursorGlow } from "@/lib/hooks/useCursorGlow";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { UseSiteGeneratorResult } from "@/lib/hooks/useSiteGenerator";
import type { ComposerMode } from "@/types";

interface HeroProps {
  generator: UseSiteGeneratorResult;
  onGenerate: (prompt: string, mode: ComposerMode) => void;
}

export function Hero({ generator, onGenerate }: HeroProps) {
  const { t } = useLanguage();
  const heroRef = useCursorGlow<HTMLElement>();

  return (
    <section className="hero" ref={heroRef}>
      <RibbonBackground />
      <div className="hero__glow" />
      <div className="hero__inner">
        <Logo size={60} />
        <h1>{t("hero_headline")}</h1>
        <p className="lede">{t("hero_lede")}</p>
        <div className="hero__row">
          <Composer onGenerate={onGenerate} isBusy={generator.status === "loading"} />
          <ErrorBoundary onReset={generator.reset}>
            <PreviewPanel generator={generator} />
          </ErrorBoundary>
        </div>
      </div>
    </section>
  );
}
