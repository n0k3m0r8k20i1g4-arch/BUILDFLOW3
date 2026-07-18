"use client";

interface SiteFrameProps {
  document: string;
  title?: string;
}

/**
 * Renders the generated site for real, in an <iframe srcDoc>.
 *
 * `sandbox="allow-scripts"` (and nothing else) is deliberate: the
 * generated JS can run, but the frame can't navigate the top window,
 * open popups, submit forms to a real destination, or read/write the
 * parent page's cookies/storage — important since this content may be
 * AI-generated and shouldn't be trusted the way first-party code is.
 */
export function SiteFrame({ document, title = "Generated site preview" }: SiteFrameProps) {
  return (
    <iframe
      className="result__frame"
      srcDoc={document}
      title={title}
      sandbox="allow-scripts"
      loading="lazy"
    />
  );
}
