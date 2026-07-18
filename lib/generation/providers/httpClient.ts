import { ProviderError } from "./types";

export interface TimedFetchOptions {
  url: string;
  init: RequestInit;
  timeoutMs: number;
  /** Used only in error messages, e.g. "Anthropic", "OpenAI", "Gemini". */
  vendorLabel: string;
}

/**
 * Shared request/timeout/error-wrapping logic for every HTTP-based
 * provider adapter (anthropicProvider.ts, openaiProvider.ts,
 * geminiProvider.ts). Each vendor's URL/headers/body shape — and how to
 * extract generated text from its particular JSON response shape — stays
 * in that vendor's own file, since that part is genuinely
 * vendor-specific. This only centralizes what was previously copy-pasted
 * three times nearly verbatim: the AbortController/timeout setup,
 * non-2xx handling, and wrapping every failure mode into a `ProviderError`.
 *
 * Adding a fourth vendor means one function that builds a request and
 * calls this — not another copy of the timeout/error dance.
 */
export async function fetchJsonWithTimeout<T>(options: TimedFetchOptions): Promise<T> {
  const { url, init, timeoutMs, vendorLabel } = options;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { ...init, signal: controller.signal });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new ProviderError(`${vendorLabel} API error (${res.status}). ${body.slice(0, 300)}`, 502);
    }

    return (await res.json()) as T;
  } catch (error) {
    if (error instanceof ProviderError) throw error;
    if (error instanceof Error && error.name === "AbortError") {
      throw new ProviderError(`${vendorLabel} took too long to respond.`, 504);
    }
    throw new ProviderError(error instanceof Error ? error.message : `Unknown ${vendorLabel} error.`, 502);
  } finally {
    clearTimeout(timeout);
  }
}
