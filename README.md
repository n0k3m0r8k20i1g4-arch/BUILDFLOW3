# Buildflow — Next.js implementation

A component-based Next.js (App Router) + TypeScript + Tailwind CSS build of
Buildflow, an AI website generator. Describe a site in the composer and it
produces a real page structure, design decisions, HTML, CSS, JavaScript,
and a React component — rendered live in the panel to the right of the
composer. From there you can keep refining it in natural language
("もっと高級感に"), one-click a few common changes (dark mode, add a
pricing section, translate it), jump to any past version, and download it
as a single file ready to drag onto a static host.

Generation runs through a **vendor-agnostic provider abstraction** (no API
key required by default; Anthropic/OpenAI/Gemini are optional, swappable
adapters), and a **Command Bar (⌘K)** gives a second, searchable way to
trigger actions available elsewhere in the UI. See **ROADMAP.md** for the
critical analysis behind these choices, what's intentionally not built
yet, and why.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000:

1. Type a description into the composer, or click the sliders icon for a
   short structured form (target / mood / pages / animation / SEO), or
   click **最適化** to auto-expand a short input before sending.
2. Hit send (or Cmd/Ctrl+Enter). The real site renders in the right panel.
3. Type a follow-up instruction in the bar under the tabs — or click one
   of the Quick Action chips (Dark mode, Add FAQ, Improve UI, ...) — to
   revise it in place. Click the version label to see every version and
   jump to any of them directly.
4. Click **Download HTML** to get a single-file site ready to drag onto
   [Netlify Drop](https://app.netlify.com/drop) or push to GitHub Pages.
5. Press **⌘K** / **Ctrl+K** any time to open the command bar.

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # next lint
```

### AI generation is provider-agnostic and works without any API key

**No setup is required.** By default (`AI_PROVIDER` unset or `local`),
both `POST /api/generate` and `POST /api/revise` run a deterministic,
dependency-free generator (`lib/generation/buildSite.ts`) — no network
call, no key, no vendor lock-in.

To generate with a real model instead, copy `.env.example` to `.env.local`
and set:

```bash
AI_PROVIDER=anthropic        # or: openai | gemini
ANTHROPIC_API_KEY=sk-ant-...
```

Restart `npm run dev` after editing `.env.local`. **If the selected
provider's key is missing or invalid, the app silently falls back to
`local`** — an API key is never *required* (see
`lib/generation/providers/registry.ts`).

## Architecture at a glance

- **Design tokens live in one place** (`styles/globals.css` custom
  properties, mirrored in `tailwind.config.ts`).
- **Copy lives in one place, one file per language**
  (`lib/i18n/translations/{ja,en,zh,ko}.ts`, assembled by
  `translations/index.ts`, typed against `TranslationDict`).
- **Data is separated from presentation** (`lib/data/*.ts`).
- **State is layered, not tangled.** A generic `useVersionHistory<T>`
  (pure undo/redo/version-list, no network) sits underneath the thin
  `useSiteGenerator` (calls `/api/generate` and `/api/revise`, pushes
  results into the history hook). Modal-dismiss behavior (Escape /
  outside-click / focus-restore) is one shared `useDismissableOverlay`,
  used by both `CommandBar` and `PromptCoach`, itself built on the
  existing `useClickOutside` rather than duplicating it.
- **Any generation provider, one shared shape.** `lib/generation/providers/`
  holds the local generator and every model adapter behind one
  `GenerationProvider` interface (`generate`, `revise`), each adapter a
  thin ~90-line file that only differs in vendor request/response shape —
  the AbortController/timeout/error-wrapping boilerplate lives once in
  `providers/httpClient.ts`, not copy-pasted per vendor.
- **Any component can register a command** (`useRegisterCommands`, see
  `lib/commands/CommandBarContext.tsx`).
- **A real error boundary** (`components/ui/ErrorBoundary.tsx`) wraps the
  preview panel, so a render-time crash there shows a translated,
  resettable fallback instead of white-screening the app.

## How generation and revision flow

**First generation:**
1. `Composer.tsx` — user types/dictates a description, optionally via the
   Prompt Coach panel or the Optimize button, and hits send.
2. `app/page.tsx`'s `handleGenerate` → `useSiteGenerator().generate()` →
   `POST /api/generate` → `selectProvider()` picks a provider →
   `provider.generate()` → a `GeneratedSite` comes back and becomes the
   first entry in version history.

**Revising** (typed instruction, or a Quick Action chip):
1. `ReviseBar` / `QuickActions` (inside `ResultView`) call
   `useSiteGenerator().revise(instruction, lang)`.
2. `POST /api/revise` with `{ site, instruction, lang }` → the same
   `selectProvider()` → `provider.revise()`.
   - The **local** provider re-runs the same category/mood analyzer used
     for first-time generation over `site.prompt + "\n" + instruction` —
     genuinely reactive to words it already understands (mood keywords
     were broadened specifically so "もっと高級感に" / "luxury" resolve to
     the "elegant" palette), not a canned animation.
   - Every **model-backed** provider sends the current HTML/CSS/design
     plus the instruction and asks for the same section format back.
3. The result is pushed onto version history (not overwriting it) with
   the instruction text as its label — this is simultaneously "version
   history" and "prompt history".
4. In-flight requests are cancelled if a new `generate`/`revise` call
   starts before the previous one resolves (see `useSiteGenerator`'s
   `AbortController` handling), so a slow, stale response can never
   overwrite a newer one.

**Rendering:** `PreviewPanel` shows `ResultView` any time `generator.site`
exists — including mid-revise or right after a failed revise — so
refining the site never makes the whole panel disappear.

## The generation engine (`lib/generation/`)

| File | Purpose |
|---|---|
| `types.ts` | Shared `GeneratedSite`, `PageSection`, `DesignSpec`, `GenerationSource` shapes. |
| `promptAnalysis.ts` | Multilingual category/mood/name detection — the same analyzer powers first-time generation *and* the local provider's revise(). |
| `palettes.ts`, `copy.ts` | The 4 color/font palettes and all localized copy templates (also reused by `promptOptimizer.ts`). |
| `buildContent.ts` / `render.ts` | Content model → HTML/CSS/JS/React. |
| `buildSite.ts` | `buildSiteFromPrompt()` — the local provider's engine. |
| `promptOptimizer.ts` | **Prompt Optimizer** (expands a short input, purely client-side) and **Prompt Coach** (composes the wizard's structured answers into prompt text). Both reuse `promptAnalysis.ts`/`copy.ts`. |
| `providers/types.ts` | The `GenerationProvider` interface and `ProviderError`. |
| `providers/httpClient.ts` | Shared `fetchJsonWithTimeout()` — the AbortController/timeout/non-2xx/error-wrapping logic every vendor adapter needs, written once. |
| `providers/sectionParser.ts` | The vendor-agnostic contract: one system prompt per mode (generate/revise) and one parser, shared by every model adapter. |
| `providers/localProvider.ts`, `anthropicProvider.ts`, `openaiProvider.ts`, `geminiProvider.ts` | One local engine + 3 thin HTTP adapters built on `httpClient.ts`. |
| `providers/registry.ts` | `selectProvider()` — reads `AI_PROVIDER`, degrades to `local` if unavailable. |

`lib/preview/composeDocument.ts` turns any `GeneratedSite` into one
standalone HTML string (iframe / "open in new tab" / download).

## The Command Bar (`lib/commands/`, `components/command-bar/`)

Global ⌘K/Ctrl+K to open, `useRegisterCommands(commands)` for any
component to contribute actions, `useDismissableOverlay` for Escape /
outside-click / focus-restore. Currently registered: language switching,
focusing the composer, focusing the template search, clearing the
current generation. `Topbar.tsx` has a visible "⌘K" button alongside the
shortcut.

## Continuous improvement & version history

- **`ReviseBar`** — the always-visible instruction box under the result
  tabs; typing "もっと高級感に" and hitting send revises the site in
  place, on whichever provider is active.
- **`QuickActions`** — one-click canned instructions (Dark mode, Add FAQ,
  Add pricing, Improve UI, Convert to SaaS, Translate to each other
  language) piped into the exact same `revise()` call — no separate
  mechanism. Structural edits (add/remove a section) work much better
  with a real AI provider configured than with `local`, since the local
  provider can only re-analyze category/mood, not rewrite arbitrary HTML.
- **`HistoryPanel`** — a clickable list of every version made this
  session, labeled with what produced it (the original prompt, or each
  revise instruction) — click any entry to jump straight to it, not just
  one step back/forward.
- Under the hood: **`useVersionHistory<T>`** (`lib/hooks/`) is a generic,
  network-free linear undo/redo/version-list state machine; `useSiteGenerator`
  is the thin layer that calls the AI APIs and feeds results into it.
  Linear (not branching) by design — see ROADMAP.md.

## Prompt assistance

- **Prompt Coach** (`components/hero/PromptCoach.tsx`, opened via the
  sliders icon) — a one-screen form instead of a multi-turn chat, for
  reliability. Dismissable via Escape, outside click, or its close button.
- **Prompt Optimizer** (`composer__optimize` button) — expands whatever's
  currently typed, entirely client-side.

## Deploying what you generate

`ResultView` has a **Download HTML** button producing one self-contained
`.html` file (same document the live preview renders). No OAuth or
hosting-provider integration is wired up yet (see ROADMAP.md for why
that's a separate workstream) — but the downloaded file can be published
immediately by dragging it onto
[Netlify Drop](https://app.netlify.com/drop), or committing it to a
GitHub Pages repo, with no build step.

## Voice input (`lib/hooks/useVoiceInput.ts`)

Progressive enhancement around the browser's `SpeechRecognition` API — a
plain, inert button on unsupported browsers, no regression.

## Folder-by-folder map

**`app/`** — `layout.tsx` (fonts, providers), `page.tsx` (composes
everything, owns toast/sidebar state), `api/generate/route.ts`,
`api/revise/route.ts`.

**`components/hero/`** — `Hero.tsx` (wraps `PreviewPanel` in
`ErrorBoundary`), `RibbonBackground.tsx`, `Composer.tsx`,
`ComposerTabs.tsx`, `PromptCoach.tsx`, `DemoPreview.tsx` (idle loop).

**`components/preview/`** — `PreviewPanel.tsx`, `ResultView.tsx` (tabs +
`QuickActions` + `HistoryPanel` + `ReviseBar` + download), `ReviseBar.tsx`,
`QuickActions.tsx`, `HistoryPanel.tsx`, `SiteFrame.tsx` (sandboxed
iframe), `CodeBlock.tsx`, `StructureList.tsx`, `DesignSummary.tsx`,
`LoadingPreview.tsx`, `ErrorPreview.tsx`.

**`components/layout/`**, **`components/gallery/`**,
**`components/inspiration/`**, **`components/ui/`** (now including
`ErrorBoundary.tsx`), **`components/icons/`**, **`components/command-bar/`**
— page chrome, template gallery, inspiration strip, shared primitives,
icon set, the ⌘K modal.

**`lib/`** — `generation/` (engine + providers, table above), `preview/`
(`composeDocument.ts`), `commands/` (command registry), `i18n/`
(`translations/{ja,en,zh,ko,index}.ts` + `LanguageContext.tsx`), `hooks/`
(`useSiteGenerator`, `useVersionHistory`, `useDemoCycle`, `useVoiceInput`,
`useTypewriter`, `useCursorGlow`, `useClickOutside`,
`useDismissableOverlay`), `data/` (gallery/nav content), `utils.ts`.

**`types/index.ts`** — shared UI types (`Lang`, `TranslationDict`,
`ComposerMode`, ...). Generation types live in `lib/generation/types.ts`;
command types in `lib/commands/types.ts`.

## Extending it

- **Add a language:** `Lang` in `types/index.ts` + a new
  `lib/i18n/translations/<code>.ts` (TypeScript enforces every key is
  present) + registration in `translations/index.ts` + entries in
  `lib/generation/copy.ts`.
- **Add a template card:** `lib/data/templates.ts`.
- **Change what generate/revise produce:** edit the two system prompt
  builders in `lib/generation/providers/sectionParser.ts` — shared by
  every vendor.
- **Add a vendor:** new file in `providers/` implementing
  `GenerationProvider` (use `fetchJsonWithTimeout` from `httpClient.ts`
  for the HTTP call), registered in `registry.ts`.
- **Add a command-bar action:** `useRegisterCommands([...])` with a
  `useMemo`-stabilized array.
- **Add another dismissable panel:** reuse `useDismissableOverlay`
  instead of writing new Escape/outside-click/focus logic.

## What was *not* implemented, and why

Several rounds of product-improvement reports were reviewed for this
build. The items below were deliberately deferred rather than stubbed out
with fake functionality — see **ROADMAP.md** for the full reasoning and
phase plan:

- **Monaco/CodeMirror code editor** (currently a read-only, copyable code
  viewer) — a real editable-code experience is a substantial UI subsystem
  of its own.
- **In-canvas visual editing** (double-click/drag/lasso-select elements),
  **Component Tree**, **Drag & Drop** — need a selection/addressing model
  for elements inside the generated HTML that doesn't exist yet; this is
  the prerequisite for most of the "独自の操作方法" list.
- **"Workspace" product shape** (Projects/Assets/Team/Settings as a
  persistent multi-project system) — needs a database and real
  authentication; this app currently has neither (everything lives in
  browser memory for one session), and faking nav items that don't
  actually persist anything would be dishonest, not a feature.
- **Team Collaboration** — needs real-time sync + accounts, a separate
  major workstream on top of the above.
- **Component Marketplace, 100+ templates, one-click themes** — mostly
  content production, not engineering.
- **Full OAuth-based one-click Deploy (Vercel/Netlify/Cloudflare) and
  GitHub push/pull** — real hosting-provider integrations needing
  registered OAuth apps this environment can't set up or test; the
  Download-HTML + drag-and-drop path above is the honest partial answer
  for now.
- **AI image generation** — needs an image-generation provider; the
  current abstraction is text-in/text-out only.
- **Figma import/export** — a dedicated file-format integration.
- **URL → similar layout** — flagged in a source report itself as needing
  copyright/ToS-aware design before implementation; not built.
- **Automated Lighthouse-style SEO/Performance/Accessibility auditing** —
  genuinely buildable without any AI provider (real static analysis), but
  not in scope this round.
- **Branching (non-linear) undo** — linear history ships now; branching
  is a deliberately later step once linear history proves useful.
- **CSS file splitting** (`styles/globals.css` is long) — identified as
  organizational debt, not fixed this round: it's never actually caused a
  bug (unlike the translations file, which is why *that* got split), and
  splitting CSS mechanically carries real risk of selector mistakes for
  comparatively low reward. See ROADMAP.md.
