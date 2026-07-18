"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

export function ErrorPreview({ message }: { message: string | null }) {
  const { t } = useLanguage();

  return (
    <div className="demo" role="alert">
      <div className="demo__frame">
        <div className="demo__bar">
          <span />
          <span />
          <span />
          <div className="demo__url">error</div>
        </div>
        <div className="preview-error__body">
          <p className="preview-error__message">{message || t("preview_error_generic")}</p>
        </div>
      </div>
    </div>
  );
}
