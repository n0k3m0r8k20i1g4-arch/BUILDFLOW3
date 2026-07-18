import {
  buildGenerationSystemPrompt,
  buildGenerationUserMessage,
  buildReviseSystemPrompt,
  buildReviseUserMessage,
  parseGeneratedSections,
} from "./sectionParser";
import { fetchJsonWithTimeout } from "./httpClient";
import { ProviderError, type GenerationProvider } from "./types";

const DEFAULT_MODEL = "gemini-2.5-flash";
const DEFAULT_MAX_TOKENS = 8000;
const TIMEOUT_MS = 55_000;

interface GeminiResponse {
  candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
}

function apiUrl(model: string, apiKey: string): string {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
}

async function callGemini(system: string, userMessage: string, apiKey: string): Promise<string> {
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const maxTokens = Number(process.env.GEMINI_MAX_TOKENS) || DEFAULT_MAX_TOKENS;

  const data = await fetchJsonWithTimeout<GeminiResponse>({
    url: apiUrl(model, apiKey),
    timeoutMs: TIMEOUT_MS,
    vendorLabel: "Gemini",
    init: {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: userMessage }] }],
        generationConfig: { temperature: 0.6, maxOutputTokens: maxTokens },
      }),
    },
  });

  const parts = data.candidates?.[0]?.content?.parts ?? [];
  return parts.map((part) => part.text ?? "").join("\n");
}

function requireApiKey(): string {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new ProviderError("GEMINI_API_KEY is not set.", 500);
  return apiKey;
}

export const geminiProvider: GenerationProvider = {
  id: "gemini",
  displayName: "Google Gemini",
  isAvailable: () => !!process.env.GEMINI_API_KEY,
  async generate(input) {
    const apiKey = requireApiKey();
    const text = await callGemini(
      buildGenerationSystemPrompt(input.lang),
      buildGenerationUserMessage(input.prompt, input.mode),
      apiKey
    );
    const site = parseGeneratedSections(text, input.prompt, input.lang, "gemini");
    if (!site) {
      throw new ProviderError(
        "The AI response could not be parsed into a website. Please try rephrasing your description.",
        502
      );
    }
    return site;
  },
  async revise({ site, instruction, lang }) {
    const apiKey = requireApiKey();
    const text = await callGemini(buildReviseSystemPrompt(lang), buildReviseUserMessage(site, instruction), apiKey);
    const revised = parseGeneratedSections(text, site.prompt, lang, "gemini", site);
    if (!revised) {
      throw new ProviderError(
        "The AI response could not be parsed into a website. Please try rephrasing your instruction.",
        502
      );
    }
    return revised;
  },
};
