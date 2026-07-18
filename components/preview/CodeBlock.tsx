"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface CodeBlockProps {
  code: string;
  language: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API can be unavailable (e.g. insecure context) — fail silently.
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__toolbar">
        <span className="code-block__lang">{language}</span>
        <button type="button" onClick={handleCopy}>
          {copied ? t("preview_copied") : t("preview_copy")}
        </button>
      </div>
      <pre className="code-block__pre">
        <code>{code || "—"}</code>
      </pre>
    </div>
  );
}
