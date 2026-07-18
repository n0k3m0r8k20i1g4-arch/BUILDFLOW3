import {
  buildGenerationSystemPrompt,
  buildGenerationUserMessage,
  buildReviseSystemPrompt,
  buildReviseUserMessage,
  parseGeneratedSections,
} from "./sectionParser";
import { fetchJsonWithTimeout } from "./httpClient";
import { ProviderError, type GenerationProvider } from "./types";

const API_URL = "https://api.anthropic.com/v1/messages";
const API_VERSION = "2023-06-01";
const DEFAULT_MODEL = "claude-sonnet-5";
const DEFAULT_MAX_TOKENS = 8000;
const TIMEOUT_MS = 55_000;

interface AnthropicResponse {
  content?: Array<{ type: string; text?: string }>;
}

async function callAnthropic(system: string, userMessage: string, apiKey: string): Promise<string> {
  const model = process.env.ANTHROPIC_MODEL?.trim() || DEFAULT_MODEL;
  const maxTokens = Number(process.env.ANTHROPIC_MAX_TOKENS) || DEFAULT_MAX_TOKENS;

  const data = await fetchJsonWithTimeout<AnthropicResponse>({
    url: API_URL,
    timeoutMs: TIMEOUT_MS,
    vendorLabel: "Anthropic",
    init: {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": API_VERSION,
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        temperature: 0.6,
        system,
        messages: [{ role: "user", content: userMessage }],
      }),
    },
  });

  return (data.content ?? [])
    .filter((block) => block.type === "text" && typeof block.text === "string")
    .map((block) => block.text as string)
    .join("\n");
}

function requireApiKey(): string {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new ProviderError("ANTHROPIC_API_KEY is not set.", 500);
  return apiKey;
}

export const anthropicProvider: GenerationProvider = {
  id: "anthropic",
  displayName: "Anthropic Claude",
  isAvailable: () => !!process.env.ANTHROPIC_API_KEY,
  async generate(input) {
    const apiKey = requireApiKey();
    const text = await callAnthropic(
      buildGenerationSystemPrompt(input.lang),
      buildGenerationUserMessage(input.prompt, input.mode),
      apiKey
    );
    const site = parseGeneratedSections(text, input.prompt, input.lang, "anthropic");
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
    const text = await callAnthropic(buildReviseSystemPrompt(lang), buildReviseUserMessage(site, instruction), apiKey);
    const revised = parseGeneratedSections(text, site.prompt, lang, "anthropic", site);
    if (!revised) {
      throw new ProviderError(
        "The AI response could not be parsed into a website. Please try rephrasing your instruction.",
        502
      );
    }
    return revised;
  },
};
