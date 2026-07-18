import type { GeneratedSite } from "@/lib/generation/types";
import { buildPreviewDocument } from "@/lib/generation/render";

/**
 * Produces one standalone, self-contained HTML document from a
 * GeneratedSite — used for the sandboxed <iframe srcDoc>, the "open in
 * new tab" action, and the downloadable .html file.
 *
 * The two generation paths hand back `html` in different shapes, so this
 * branches on `generatedBy`:
 *  - "local" (lib/generation/buildSite.ts): `html` is already a full
 *    `<!DOCTYPE html>` document that references style.css/script.js as if
 *    they were separate files (see render.ts's renderHtml). We reuse the
 *    existing buildPreviewDocument() helper to inline them exactly —
 *    safe to do with an exact string match because *we* generated that
 *    markup ourselves.
 *  - any real provider ("anthropic" | "openai" | "gemini", see
 *    lib/generation/providers/): the model is asked to return only the
 *    markup that belongs inside <body>, since relying on an LLM to
 *    reproduce an exact placeholder string byte-for-byte would be
 *    fragile. We wrap it in a minimal document ourselves instead.
 */
export function composeDocument(site: GeneratedSite): string {
  if (site.generatedBy === "local") {
    return buildPreviewDocument(site.html, site.css, site.js);
  }

  return `<!DOCTYPE html>
<html lang="${site.lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(site.siteName)}</title>
<style>
${site.css}
</style>
</head>
<body>
${site.html}
<script>
${site.js}
</script>
</body>
</html>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
