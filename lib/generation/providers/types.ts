import type { ComposerMode, Lang } from "@/types";
import type { GeneratedSite, GenerationSource } from "../types";

export interface GenerationInput {
  prompt: string;
  lang: Lang;
  mode?: ComposerMode;
}

export interface ReviseInput {
  /** The site as it exists right now, before this revision. */
  site: GeneratedSite;
  /** A natural-language instruction, e.g. "もっと高級感に", "make the buttons bigger". */
  instruction: string;
  lang: Lang;
}

/**
 * The one interface every generation backend implements.
 *
 * The always-available local/mock generator and every real model adapter
 * (Anthropic, OpenAI, Gemini, ...) are equal peers behind this interface.
 * Nothing outside `lib/generation/providers/` ever imports a vendor SDK or
 * depends on a vendor's response shape directly — `app/api/generate/route.ts`
 * and `app/api/revise/route.ts` only ever talk to whichever
 * `GenerationProvider` the registry hands them.
 *
 * Adding a new vendor means adding one new file here that implements this
 * interface and registering it in `registry.ts` — nothing else changes.
 */
export interface GenerationProvider {
  id: GenerationSource;
  displayName: string;
  /** True if this provider has what it needs (e.g. an API key) to run right now. */
  isAvailable(): boolean;
  generate(input: GenerationInput): Promise<GeneratedSite>;
  /** Applies a natural-language instruction to an already-generated site. */
  revise(input: ReviseInput): Promise<GeneratedSite>;
}

export class ProviderError extends Error {
  constructor(message: string, public readonly status: number = 502) {
    super(message);
    this.name = "ProviderError";
  }
}
