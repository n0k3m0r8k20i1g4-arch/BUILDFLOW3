"use client";

import { useMemo, useState } from "react";
import type { TranslationDict } from "@/types";
import { SiteFrame } from "./SiteFrame";
import { CodeBlock } from "./CodeBlock";
import { StructureList } from "./StructureList";
import { DesignSummary } from "./DesignSummary";
import { ReviseBar } from "./ReviseBar";
import { HistoryPanel } from "./HistoryPanel";
import { QuickActions } from "./QuickActions";
import { composeDocument } from "@/lib/preview/composeDocument";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { UseSiteGeneratorResult } from "@/lib/hooks/useSiteGenerator";
import { cn } from "@/lib/utils";

type TabId = "preview" | "structure" | "design" | "html" | "css" | "js" | "react";

const TABS: Array<{ id: TabId; labelKey: keyof TranslationDict }> = [
  { id: "preview", labelKey: "preview_tab_preview" },
  { id: "structure", labelKey: "preview_tab_structure" },
  { id: "design", labelKey: "preview_tab_design" },
  { id: "html", labelKey: "preview_tab_html" },
  { id: "css", labelKey: "preview_tab_css" },
  { id: "js", labelKey: "preview_tab_js" },
  { id: "react", labelKey: "preview_tab_react" },
];

export function ResultView({ generator }: { generator: UseSiteGeneratorResult }) {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<TabId>("preview");
  const [isHistoryPanelOpen, setIsHistoryPanelOpen] = useState(false);

  const site = generator.site!; // PreviewPanel only renders this component once `generator.site` is non-null.
  const htmlDocument = useMemo(() => composeDocument(site), [site]);
  const isBusy = generator.status === "loading";

  function handleOpenInNewTab() {
    const blob = new Blob([htmlDocument], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  function handleDownload() {
    const blob = new Blob([htmlDocument], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${site.siteName || "site"}.html`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  return (
    <div className="result">
      <div className="result__tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={cn("result__tab", active === tab.id && "is-active")}
            onClick={() => setActive(tab.id)}
          >
            {t(tab.labelKey)}
          </button>
        ))}
        {active === "preview" && (
          <button type="button" className="result__action" onClick={handleOpenInNewTab}>
            {t("preview_open_new_tab")}
          </button>
        )}
      </div>

      <p className="result__notice">
        {t(site.generatedBy === "local" ? "preview_badge_template" : "preview_badge_ai")}
      </p>

      <div className={cn("result__body", isBusy && "is-busy")}>
        {active === "preview" && <SiteFrame document={htmlDocument} />}
        {active === "structure" && <StructureList sections={site.pageStructure} />}
        {active === "design" && <DesignSummary design={site.design} />}
        {active === "html" && <CodeBlock code={site.html} language="HTML" />}
        {active === "css" && <CodeBlock code={site.css} language="CSS" />}
        {active === "js" && <CodeBlock code={site.js} language="JavaScript" />}
        {active === "react" && <CodeBlock code={site.react} language="React (JSX)" />}
      </div>

      <QuickActions
        onRevise={(instruction, targetLang) => void generator.revise(instruction, targetLang)}
        disabled={isBusy}
        currentLang={lang}
      />

      {isHistoryPanelOpen && (
        <HistoryPanel history={generator.history} activeIndex={generator.historyIndex} onSelect={generator.goToVersion} />
      )}

      <ReviseBar
        onRevise={(instruction) => void generator.revise(instruction, lang)}
        isBusy={isBusy}
        errorMessage={generator.status === "error" ? generator.errorMessage : null}
        historyIndex={generator.historyIndex}
        historyLength={generator.history.length}
        canUndo={generator.canUndo}
        canRedo={generator.canRedo}
        onUndo={generator.undo}
        onRedo={generator.redo}
        isHistoryPanelOpen={isHistoryPanelOpen}
        onToggleHistoryPanel={() => setIsHistoryPanelOpen((open) => !open)}
      />

      <div className="deploy">
        <button type="button" className="deploy__download" onClick={handleDownload}>
          {t("deploy_download")}
        </button>
        <p className="deploy__hint">
          <strong>{t("deploy_instructions_title")}</strong> — {t("deploy_instructions_body")}
        </p>
      </div>
    </div>
  );
}
