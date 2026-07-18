import { NextRequest, NextResponse } from "next/server";
import type { ComposerMode, Lang } from "@/types";
import type { GeneratedSite } from "@/lib/generation/types";
import { selectProvider } from "@/lib/generation/providers/registry";
import { ProviderError } from "@/lib/generation/providers/types";

export interface GenerateRequestBody {
  prompt: string;
  mode?: ComposerMode;
  lang?: Lang;
}

export interface GenerateResponseBody {
  status: "ok" | "error";
  message?: string;
  site?: GeneratedSite;
}

const SUPPORTED_LANGS: Lang[] = ["ja", "en", "zh", "ko"];
const MAX_PROMPT_LENGTH = 2000;

function normalizeLang(value: unknown): Lang {
  return typeof value === "string" && (SUPPORTED_LANGS as string[]).includes(value)
    ? (value as Lang)
    : "ja";
}

/**
 * Turns a text description into a real, working one-page website: page
 * structure, design decisions, HTML, CSS, JS, and an equivalent React
 * component.
 *
 * This route is intentionally vendor-agnostic: it never imports a
 * specific AI SDK or knows which provider is active. `selectProvider()`
 * (lib/generation/providers/registry.ts) picks one based on the
 * `AI_PROVIDER` env var and always degrades to the local, no-API-key
 * generator if the requested provider isn't configured — so this feature
 * works out of the box, and switching (or adding) a vendor never touches
 * this file.
 */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as GenerateRequestBody | null;

  if (!body || typeof body.prompt !== "string" || body.prompt.trim().length === 0) {
    return NextResponse.json<GenerateResponseBody>(
      { status: "error", message: "A non-empty `prompt` is required." },
      { status: 400 }
    );
  }

  const prompt = body.prompt.trim().slice(0, MAX_PROMPT_LENGTH);
  const lang = normalizeLang(body.lang);
  const { provider } = selectProvider();

  try {
    const site = await provider.generate({ prompt, lang, mode: body.mode });
    return NextResponse.json<GenerateResponseBody>({ status: "ok", site });
  } catch (error) {
    if (error instanceof ProviderError) {
      return NextResponse.json<GenerateResponseBody>(
        { status: "error", message: error.message },
        { status: error.status }
      );
    }
    return NextResponse.json<GenerateResponseBody>(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error while generating the site.",
      },
      { status: 500 }
    );
  }
}
