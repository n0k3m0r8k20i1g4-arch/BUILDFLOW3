"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { MobileToggle } from "@/components/layout/MobileToggle";
import { Hero } from "@/components/hero/Hero";
import { Gallery } from "@/components/gallery/Gallery";
import { Inspiration } from "@/components/inspiration/Inspiration";
import { Toast } from "@/components/ui/Toast";
import { CommandBar } from "@/components/command-bar/CommandBar";
import { useSiteGenerator } from "@/lib/hooks/useSiteGenerator";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { useRegisterCommands } from "@/lib/commands/CommandBarContext";
import { PlusCircleIcon } from "@/components/icons";
import type { ComposerMode } from "@/types";

const TOAST_DURATION_MS = 2600;

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const generator = useSiteGenerator();
  const { t, lang } = useLanguage();

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(null), TOAST_DURATION_MS);
  }, []);

  const handleGenerate = useCallback(
    (prompt: string, mode: ComposerMode) => {
      if (!prompt.trim()) {
        showToast(t("toast_empty_prompt"));
        return;
      }
      void generator.generate(prompt, mode, lang);
    },
    [generator, lang, showToast, t]
  );

  // Surface success/error as a toast whenever a real generation settles —
  // Composer and PreviewPanel only care about `generator.status`, this is
  // the one place that also needs to know *when* it changed.
  useEffect(() => {
    if (generator.status === "result") {
      showToast(t("send_toast"));
    } else if (generator.status === "error") {
      showToast(generator.errorMessage || t("preview_error_generic"));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generator.status]);

  const generatorCommands = useMemo(
    () => [
      {
        id: "reset-preview",
        label: t("cmd_reset_preview"),
        group: t("cmd_group_generate"),
        icon: PlusCircleIcon,
        run: () => generator.reset(),
      },
    ],
    [generator, t]
  );
  useRegisterCommands(generatorCommands);

  return (
    <div className="app">
      <MobileToggle onOpen={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main">
        <Topbar />
        <Hero generator={generator} onGenerate={handleGenerate} />
        <Gallery />
        <Inspiration />
      </main>
      <Toast message={toastMessage ?? ""} visible={toastMessage !== null} />
      <CommandBar />
    </div>
  );
}
