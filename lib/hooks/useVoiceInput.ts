"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/types";

/**
 * Minimal shape of the (non-standardized) Web Speech API's
 * SpeechRecognition object — kept loose/local instead of pulling in a
 * third-party @types package for a browser API that isn't part of the
 * official DOM lib yet.
 */
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const LOCALE_MAP: Record<Lang, string> = {
  ja: "ja-JP",
  en: "en-US",
  zh: "zh-CN",
  ko: "ko-KR",
};

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export interface UseVoiceInputResult {
  isSupported: boolean;
  isListening: boolean;
  toggle: () => void;
}

/**
 * Wraps the browser's SpeechRecognition API as a progressive enhancement
 * for the composer's mic button. On browsers without support (`isSupported`
 * is false), the button behaves exactly as it did before this hook existed
 * — a plain icon with no handler, no regression.
 */
export function useVoiceInput(lang: Lang, onResult: (transcript: string) => void): UseVoiceInputResult {
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  useEffect(() => {
    setIsSupported(!!getSpeechRecognitionCtor());
  }, []);

  const toggle = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new Ctor();
    recognition.lang = LOCALE_MAP[lang];
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? "")
        .join(" ")
        .trim();
      if (transcript) onResultRef.current(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isListening, lang]);

  useEffect(() => {
    return () => recognitionRef.current?.stop();
  }, []);

  return { isSupported, isListening, toggle };
}
