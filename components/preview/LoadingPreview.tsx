"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

/**
 * Reuses the exact same .demo / .demo__* classes as the idle marketing
 * loop (see globals.css) so no new CSS is needed — just always shown in
 * its "loading" state while a real /api/generate request is in flight.
 */
export function LoadingPreview() {
  const { t } = useLanguage();

  return (
    <div className="demo" aria-hidden="true">
      <div className="demo__frame">
        <div className="demo__bar">
          <span />
          <span />
          <span />
          <div className="demo__url">…</div>
        </div>
        <div className="demo__body is-loading" data-theme="violet">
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
        <span>{t("demo_generating")}</span>
      </div>
    </div>
  );
}
