"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Lang, TranslationDict } from "@/types";
import { translations, SUPPORTED_LANGS } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** The full dictionary for the current language (useful for arrays like typewriter_lines). */
  dict: TranslationDict;
  /** Look up a single translated string by key. */
  t: (key: keyof TranslationDict) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = "bf_lang";

function isSupported(value: string): value is Lang {
  return (SUPPORTED_LANGS as string[]).includes(value);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Default to Japanese on the server render; the effect below reconciles
  // this with the visitor's stored preference / browser locale on mount.
  const [lang, setLangState] = useState<Lang>("ja");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored && isSupported(stored)) {
      setLangState(stored);
      return;
    }
    const browserLang = (navigator.language || "ja").slice(0, 2);
    if (isSupported(browserLang)) {
      setLangState(browserLang);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // localStorage can be unavailable (private browsing, etc.) — safe to ignore.
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const dict = translations[lang] ?? translations.ja;

  const t = useCallback(
    (key: keyof TranslationDict): string => {
      const value = dict[key];
      return typeof value === "string" ? value : "";
    },
    [dict]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, dict, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
