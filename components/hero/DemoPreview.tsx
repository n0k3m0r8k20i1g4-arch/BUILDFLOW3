"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { UseDemoCycleResult } from "@/lib/hooks/useDemoCycle";
import { cn } from "@/lib/utils";

export function DemoPreview({ demo }: { demo: UseDemoCycleResult }) {
  const { t } = useLanguage();

  return (
    <div className="demo" aria-hidden="true">
      <div className="demo__frame">
        <div className="demo__bar">
          <span />
          <span />
          <span />
          <div className="demo__url">{demo.url}</div>
        </div>
        <div className={cn("demo__body", demo.isLoading && "is-loading")} data-theme={demo.theme}>
          <div className="demo__skeleton" />
          <div className="demo__site">
            <div className="demo__hero" />
            <div className="demo__lines">
              <span />
              <span />
              <span />
            </div>
            <div className="demo__cta" />
          </div>
        </div>
      </div>
      <div className="demo__status">
        <span className="demo__dot" />
        <span>{demo.isLoading ? t("demo_generating") : t("demo_ready")}</span>
      </div>
    </div>
  );
}
