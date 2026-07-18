import type { SiteContent } from "./buildContent";

const STYLESHEET_LINK = '<link rel="stylesheet" href="style.css" />';
const SCRIPT_TAG = '<script src="script.js" defer></script>';

/** Full HTML document for the generated site (references style.css / script.js as separate files, like a real exported project). */
export function renderHtml(content: SiteContent): string {
  const { siteName, navHome, heroHeading, heroBody, ctaLabel, sections, contactForm, rightsReserved, lang } = content;
  const [about, services, gallery, contact] = sections;
  const year = new Date().getFullYear();

  const serviceCards = (services.items ?? [])
    .map((item) => `        <div class="card">\n          <h3>${escapeHtml(item)}</h3>\n        </div>`)
    .join("\n");

  const galleryItems = Array.from({ length: 6 })
    .map((_, i) => `        <div class="gallery-item" aria-hidden="true">${i + 1}</div>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(siteName)}</title>
  ${STYLESHEET_LINK}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <span class="brand">${escapeHtml(siteName)}</span>
      <button class="nav-toggle" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav">
        <a href="#home">${escapeHtml(navHome)}</a>
        <a href="#about">${escapeHtml(about.label)}</a>
        <a href="#services">${escapeHtml(services.label)}</a>
        <a href="#gallery">${escapeHtml(gallery.label)}</a>
        <a href="#contact">${escapeHtml(contact.label)}</a>
      </nav>
    </div>
  </header>

  <section id="home" class="hero">
    <div class="container">
      <h1>${escapeHtml(heroHeading)}</h1>
      <p>${escapeHtml(heroBody)}</p>
      <a href="#contact" class="btn">${escapeHtml(ctaLabel)}</a>
    </div>
  </section>

  <section id="about" class="section reveal">
    <div class="container">
      <h2>${escapeHtml(about.heading)}</h2>
      <p>${escapeHtml(about.body)}</p>
    </div>
  </section>

  <section id="services" class="section section-alt reveal">
    <div class="container">
      <h2>${escapeHtml(services.heading)}</h2>
      <p>${escapeHtml(services.body)}</p>
      <div class="cards">
${serviceCards}
      </div>
    </div>
  </section>

  <section id="gallery" class="section reveal">
    <div class="container">
      <h2>${escapeHtml(gallery.heading)}</h2>
      <p>${escapeHtml(gallery.body)}</p>
      <div class="gallery-grid">
${galleryItems}
      </div>
    </div>
  </section>

  <section id="contact" class="section section-alt reveal">
    <div class="container">
      <h2>${escapeHtml(contact.heading)}</h2>
      <p>${escapeHtml(contact.body)}</p>
      <form class="contact-form" id="contact-form">
        <label>${escapeHtml(contactForm.name)}<input type="text" name="name" required /></label>
        <label>${escapeHtml(contactForm.email)}<input type="email" name="email" required /></label>
        <label>${escapeHtml(contactForm.message)}<textarea name="message" rows="4" required></textarea></label>
        <button type="submit" class="btn">${escapeHtml(contactForm.send)}</button>
        <p class="form-note" data-role="form-note" hidden></p>
      </form>
    </div>
  </section>

  <footer class="site-footer">
    <div class="container">
      <p>© ${year} ${escapeHtml(siteName)}. ${escapeHtml(rightsReserved)}</p>
    </div>
  </footer>

  ${SCRIPT_TAG}
</body>
</html>
`;
}

export function renderCss(content: SiteContent): string {
  const { palette } = content;

  return `:root {
  --primary: ${palette.primary};
  --primary-dark: ${palette.primaryDark};
  --accent: ${palette.accent};
  --background: ${palette.background};
  --surface: ${palette.surface};
  --text: ${palette.text};
  --font-heading: ${palette.headingFont};
  --font-body: ${palette.bodyFont};
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--background);
  color: var(--text);
  font-family: var(--font-body);
  line-height: 1.7;
}

h1, h2, h3 { font-family: var(--font-heading); margin: 0 0 16px; }

.container {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
}

.btn {
  display: inline-block;
  background: var(--primary);
  color: #fff;
  text-decoration: none;
  padding: 12px 26px;
  border-radius: 999px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}
.btn:hover { background: var(--primary-dark); transform: translateY(-1px); }

.site-header {
  position: sticky;
  top: 0;
  background: var(--surface);
  border-bottom: 1px solid rgba(0,0,0,0.06);
  z-index: 10;
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  padding-bottom: 16px;
}
.brand { font-family: var(--font-heading); font-weight: 700; font-size: 20px; color: var(--primary-dark); }
.site-nav { display: flex; gap: 24px; }
.site-nav a { color: var(--text); text-decoration: none; font-size: 14px; font-weight: 600; }
.site-nav a:hover { color: var(--primary); }

.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
}
.nav-toggle span { width: 22px; height: 2px; background: var(--text); display: block; }

.hero {
  text-align: center;
  padding: 96px 24px;
  background: linear-gradient(180deg, var(--surface), var(--background));
}
.hero h1 { font-size: clamp(28px, 4vw, 40px); }
.hero p { max-width: 560px; margin: 0 auto 28px; color: var(--text); opacity: 0.8; }

.section { padding: 72px 0; }
.section-alt { background: var(--surface); }
.section h2 { font-size: 26px; }
.section p { max-width: 640px; opacity: 0.85; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  margin-top: 32px;
}
.card {
  background: var(--background);
  border: 1px solid rgba(0,0,0,0.06);
  border-radius: 14px;
  padding: 28px 20px;
  text-align: center;
}
.card h3 { font-size: 16px; margin: 0; }

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 14px;
  margin-top: 32px;
}
.gallery-item {
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  background: linear-gradient(160deg, var(--primary), var(--accent));
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.85);
  font-family: var(--font-heading);
  font-size: 22px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
  margin-top: 32px;
}
.contact-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  opacity: 0.8;
}
.contact-form input,
.contact-form textarea {
  font: inherit;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(0,0,0,0.15);
  background: var(--background);
  color: var(--text);
}
.contact-form .btn { align-self: flex-start; }
.form-note { font-size: 13px; color: var(--primary-dark); }

.site-footer {
  padding: 32px 0;
  text-align: center;
  font-size: 13px;
  opacity: 0.6;
}

.reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.6s ease, transform 0.6s ease; }
.reveal.is-visible { opacity: 1; transform: translateY(0); }

@media (max-width: 720px) {
  .nav-toggle { display: flex; }
  .site-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--surface);
    flex-direction: column;
    padding: 12px 24px 20px;
    display: none;
    border-bottom: 1px solid rgba(0,0,0,0.06);
  }
  .site-nav.is-open { display: flex; }
  .hero { padding: 64px 20px; }
}
`;
}

export function renderJs(): string {
  return `document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var note = form.querySelector('[data-role="form-note"]');
      if (note) {
        note.hidden = false;
        note.textContent = "Thanks — this is a generated preview, so the form isn't connected yet.";
      }
      form.reset();
    });
  }
});
`;
}

/** A single-file React functional component mirroring the same markup/behavior as renderHtml + renderJs. */
export function renderReact(content: SiteContent): string {
  const { siteName, navHome, heroHeading, heroBody, ctaLabel, sections, contactForm, rightsReserved } = content;
  const [about, services, gallery, contact] = sections;
  const componentName = toComponentName(siteName);

  const serviceCards = (services.items ?? [])
    .map((item) => `        <div className="card">\n          <h3>${escapeJsx(item)}</h3>\n        </div>`)
    .join("\n");

  const galleryItems = Array.from({ length: 6 })
    .map((_, i) => `        <div className="gallery-item" aria-hidden="true">${i + 1}</div>`)
    .join("\n");

  return `import { useEffect, useState } from "react";

/**
 * Generated by Buildflow from a text prompt.
 * Drop this file into any React project — the styles are self-contained
 * in the <style> tag below, so no separate CSS import is required.
 */
export default function ${componentName}() {
  const [navOpen, setNavOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || revealEls.length === 0) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <>
      <style>{\`${indent(renderCss(content), 8)}\`}</style>

      <header className="site-header">
        <div className="container header-inner">
          <span className="brand">${escapeJsx(siteName)}</span>
          <button
            className="nav-toggle"
            aria-label="Menu"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
          >
            <span></span><span></span><span></span>
          </button>
          <nav className={navOpen ? "site-nav is-open" : "site-nav"}>
            <a href="#home" onClick={() => setNavOpen(false)}>${escapeJsx(navHome)}</a>
            <a href="#about" onClick={() => setNavOpen(false)}>${escapeJsx(about.label)}</a>
            <a href="#services" onClick={() => setNavOpen(false)}>${escapeJsx(services.label)}</a>
            <a href="#gallery" onClick={() => setNavOpen(false)}>${escapeJsx(gallery.label)}</a>
            <a href="#contact" onClick={() => setNavOpen(false)}>${escapeJsx(contact.label)}</a>
          </nav>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="container">
          <h1>${escapeJsx(heroHeading)}</h1>
          <p>${escapeJsx(heroBody)}</p>
          <a href="#contact" className="btn">${escapeJsx(ctaLabel)}</a>
        </div>
      </section>

      <section id="about" className="section reveal">
        <div className="container">
          <h2>${escapeJsx(about.heading)}</h2>
          <p>${escapeJsx(about.body)}</p>
        </div>
      </section>

      <section id="services" className="section section-alt reveal">
        <div className="container">
          <h2>${escapeJsx(services.heading)}</h2>
          <p>${escapeJsx(services.body)}</p>
          <div className="cards">
${serviceCards}
          </div>
        </div>
      </section>

      <section id="gallery" className="section reveal">
        <div className="container">
          <h2>${escapeJsx(gallery.heading)}</h2>
          <p>${escapeJsx(gallery.body)}</p>
          <div className="gallery-grid">
${galleryItems}
          </div>
        </div>
      </section>

      <section id="contact" className="section section-alt reveal">
        <div className="container">
          <h2>${escapeJsx(contact.heading)}</h2>
          <p>${escapeJsx(contact.body)}</p>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>${escapeJsx(contactForm.name)}<input type="text" name="name" required /></label>
            <label>${escapeJsx(contactForm.email)}<input type="email" name="email" required /></label>
            <label>${escapeJsx(contactForm.message)}<textarea name="message" rows={4} required /></label>
            <button type="submit" className="btn">${escapeJsx(contactForm.send)}</button>
            {submitted && (
              <p className="form-note">Thanks — this is a generated preview, so the form isn't connected yet.</p>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} ${escapeJsx(siteName)}. ${escapeJsx(rightsReserved)}</p>
        </div>
      </footer>
    </>
  );
}
`;
}

/** Combines the separate html/css/js into one self-contained document for the sandboxed <iframe srcDoc>. */
export function buildPreviewDocument(html: string, css: string, js: string): string {
  return html
    .replace(STYLESHEET_LINK, `<style>\n${css}\n</style>`)
    .replace(SCRIPT_TAG, `<script>\n${js}\n</script>`);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeJsx(value: string): string {
  // Curly braces would be interpreted as a JS expression inside JSX text.
  return escapeHtml(value).replace(/[{}]/g, (ch) => (ch === "{" ? "&#123;" : "&#125;"));
}

function indent(value: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return value
    .split("\n")
    .map((line, i) => (i === 0 ? line : pad + line))
    .join("\n");
}

function toComponentName(siteName: string): string {
  const ascii = siteName.replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const words = ascii.split(/\s+/).filter(Boolean);
  const pascal = words
    .map((w) => w[0]?.toUpperCase() + w.slice(1))
    .join("")
    .replace(/^[0-9]+/, "");
  return pascal ? `${pascal}Site` : "GeneratedSite";
}
