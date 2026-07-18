import type { GenerationSource } from "../types";
import { anthropicProvider } from "./anthropicProvider";
import { geminiProvider } from "./geminiProvider";
import { localProvider } from "./localProvider";
import { openaiProvider } from "./openaiProvider";
import type { GenerationProvider } from "./types";

const PROVIDERS: Record<GenerationSource, GenerationProvider> = {
  local: localProvider,
  anthropic: anthropicProvider,
  openai: openaiProvider,
  gemini: geminiProvider,
};

export interface ProviderSelection {
  provider: GenerationProvider;
  requestedId: GenerationSource;
  /** True if AI_PROVIDER named a provider that wasn't available, so we silently used "local" instead. */
  fellBackToLocal: boolean;
}

/**
 * Chooses a provider based on the `AI_PROVIDER` env var (default:
 * "local"). This is the one function that decides which vendor runs —
 * everything else in the app (the API route, every UI component) is
 * completely unaware of which provider is active.
 *
 * If the requested provider isn't registered or isn't available (no API
 * key configured), this always degrades to `localProvider` instead of
 * failing the request: AI features must never *require* a key to work.
 */
export function selectProvider(): ProviderSelection {
  const requested = (process.env.AI_PROVIDER?.trim().toLowerCase() || "local") as GenerationSource;
  const candidate = PROVIDERS[requested];

  if (candidate && candidate.isAvailable()) {
    return { provider: candidate, requestedId: requested, fellBackToLocal: false };
  }

  return { provider: localProvider, requestedId: requested, fellBackToLocal: requested !== "local" };
}

export function listProviders(): GenerationProvider[] {
  return Object.values(PROVIDERS);
}
