import {
  buildGenerationSystemPrompt,
  buildGenerationUserMessage,
  buildReviseSystemPrompt,
  buildReviseUserMessage,
  parseGeneratedSections,
} from "./sectionParser";
import { fetchJsonWithTimeout } from "./httpClient";
import { ProviderError, type GenerationProvider } from "./types";

const API_URL = "https://api.openai.com/v1/chat/completions";
const DEFAULT_MODEL = "gpt-4.1";
const DEFAULT_MAX_TOKENS = 8000;
const TIMEOUT_MS = 55_000;

interface OpenAIResponse {
  choices?: Array<{ message?: { content?: string } }>;
}

async function callOpenAI(system: string, userMessage: string, apiKey: string): Promise<string> {
  const model = process.env.OPENAI_MODEL?.trim() || DEFAULT_MODEL;
  const maxTokens = Number(process.env.OPENAI_MAX_TOKENS) || DEFAULT_MAX_TOKENS;

  const data = await fetchJsonWithTimeout<OpenAIResponse>({
    url: API_URL,
    timeoutMs: TIMEOUT_MS,
    vendorLabel: "OpenAI",
    init: {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature: 0.6,
        messages: [
          { role: "system", content: system },
          { role: "user", content: userMessage },
        ],
      }),
    },
  });

  return data.choices?.[0]?.message?.content ?? "";
}

function requireApiKey(): string {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new ProviderError("OPENAI_API_KEY is not set.", 500);
  return apiKey;
}

export const openaiProvider: GenerationProvider = {
  id: "openai",
  displayName: "OpenAI GPT",
  isAvailable: () => !!process.env.OPENAI_API_KEY,
  async generate(input) {
    const apiKey = requireApiKey();
    const text = await callOpenAI(
      buildGenerationSystemPrompt(input.lang),
      buildGenerationUserMessage(input.prompt, input.mode),
      apiKey
    );
    const site = parseGeneratedSections(text, input.prompt, input.lang, "openai");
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
    const text = await callOpenAI(buildReviseSystemPrompt(lang), buildReviseUserMessage(site, instruction), apiKey);
    const revised = parseGeneratedSections(text, site.prompt, lang, "openai", site);
    if (!revised) {
      throw new ProviderError(
        "The AI response could not be parsed into a website. Please try rephrasing your instruction.",
        502
      );
    }
    return revised;
  },
};
