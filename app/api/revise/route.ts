import { NextRequest, NextResponse } from "next/server";
import type { Lang } from "@/types";
import type { GeneratedSite } from "@/lib/generation/types";
import { selectProvider } from "@/lib/generation/providers/registry";
import { ProviderError } from "@/lib/generation/providers/types";

export interface ReviseRequestBody {
  site: GeneratedSite;
  instruction: string;
  lang?: Lang;
}

export interface ReviseResponseBody {
  status: "ok" | "error";
  message?: string;
  site?: GeneratedSite;
}

const SUPPORTED_LANGS: Lang[] = ["ja", "en", "zh", "ko"];
const MAX_INSTRUCTION_LENGTH = 1000;

function normalizeLang(value: unknown, fallback: Lang): Lang {
  return typeof value === "string" && (SUPPORTED_LANGS as string[]).includes(value)
    ? (value as Lang)
    : fallback;
}

function isGeneratedSite(value: unknown): value is GeneratedSite {
  if (!value || typeof value !== "object") return false;
  const site = value as Partial<GeneratedSite>;
  return typeof site.html === "string" && typeof site.css === "string" && typeof site.prompt === "string";
}

/**
 * Applies a follow-up natural-language instruction ("もっと高級感に",
 * "make the buttons bigger") to a site the user already generated —
 * BuildFlow's answer to "AIによる継続的な改善" (continuous AI
 * improvement), the single most differentiating feature identified in
 * the product report.
 *
 * Vendor-agnostic in the same way as /api/generate: this route only
 * calls `provider.revise()`, and the local provider's revise() works
 * with no API key by re-running the same deterministic analyzer that
 * powers first-time generation (see lib/generation/providers/localProvider.ts).
 */
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as ReviseRequestBody | null;

  if (!body || !isGeneratedSite(body.site) || typeof body.instruction !== "string" || body.instruction.trim().length === 0) {
    return NextResponse.json<ReviseResponseBody>(
      { status: "error", message: "A `site` and a non-empty `instruction` are required." },
      { status: 400 }
    );
  }

  const instruction = body.instruction.trim().slice(0, MAX_INSTRUCTION_LENGTH);
  const lang = normalizeLang(body.lang, body.site.lang);
  const { provider } = selectProvider();

  try {
    const site = await provider.revise({ site: body.site, instruction, lang });
    return NextResponse.json<ReviseResponseBody>({ status: "ok", site });
  } catch (error) {
    if (error instanceof ProviderError) {
      return NextResponse.json<ReviseResponseBody>(
        { status: "error", message: error.message },
        { status: error.status }
      );
    }
    return NextResponse.json<ReviseResponseBody>(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error while revising the site.",
      },
      { status: 500 }
    );
  }
}
