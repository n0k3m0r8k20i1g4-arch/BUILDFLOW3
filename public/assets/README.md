# assets

The BuildFlow design doesn't use any photographs or raster images — every
gradient, icon, and the logo mark are drawn with CSS and inline SVG so they
stay crisp at any size and can be recolored per-language/theme without
shipping extra image files.

- **logo.svg** — a static export of the "Buildflow" monogram (the same
  shape rendered live by `components/ui/Logo.tsx`), used here as the
  favicon via `app/layout.tsx`'s `metadata.icons`.

If real photography, illustrations, or product screenshots are added later
(e.g. for template previews), drop them in this folder and reference them
with Next.js's `<Image>` component from `next/image`.
