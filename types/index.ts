/**
 * Central type definitions.
 *
 * Keeping these in one place (rather than inline in each component) means
 * translations.ts, data/templates.ts, data/nav.ts and every component that
 * consumes them all agree on the same shape. When a new language or a new
 * template is added, TypeScript will immediately flag any file that is out
 * of sync.
 */

export type Lang = "ja" | "en" | "zh" | "ko";

/** Which of the composer's three tabs was active when the user hit generate. */
export type ComposerMode = "scratch" | "url" | "card";

export interface TranslationDict {
  brand_pill: string;
  nav_new_site: string;
  nav_whitelabel: string;
  nav_clients: string;
  nav_billing: string;
  nav_billing_badge: string;
  nav_projects: string;
  nav_outreach: string;
  nav_outreach_badge: string;
  nav_credits_label: string;
  nav_community: string;
  nav_affiliate: string;
  sidebar_credit_label: string;

  hero_headline: string;
  hero_lede: string;
  tab_scratch: string;
  tab_url: string;
  tab_card: string;
  typewriter_lines: string[];
  demo_generating: string;
  demo_ready: string;
  send_toast: string;

  gallery_tab_templates: string;
  gallery_tab_effects: string;
  chip_all: string;
  chip_new: string;
  chip_popular: string;
  chip_realestate: string;
  chip_pro: string;
  chip_ecommerce: string;
  search_placeholder: string;
  overlay_preview: string;
  overlay_use: string;
  card1_meta: string;
  card2_meta: string;
  card3_meta: string;
  card4_meta: string;
  empty_message: string;
  empty_reset: string;

  inspiration_heading: string;
  inspiration_sub: string;
  thumb1: string;
  thumb2: string;
  thumb3: string;
  thumb4: string;
  thumb5: string;
  thumb6: string;

  aria_help: string;
  aria_notification: string;
  aria_lang: string;
  aria_menu: string;
  aria_close: string;
  aria_settings: string;
  aria_mic: string;
  aria_attach: string;
  aria_generate: string;

  toast_empty_prompt: string;

  preview_tab_preview: string;
  preview_tab_structure: string;
  preview_tab_design: string;
  preview_tab_html: string;
  preview_tab_css: string;
  preview_tab_js: string;
  preview_tab_react: string;
  preview_open_new_tab: string;
  preview_copy: string;
  preview_copied: string;
  preview_badge_ai: string;
  preview_badge_template: string;
  preview_error_generic: string;
  preview_design_theme_label: string;
  preview_design_mood_label: string;
  preview_design_primary_label: string;
  preview_design_accent_label: string;
  preview_design_heading_font_label: string;
  preview_design_body_font_label: string;

  cmdbar_open: string;
  cmdbar_placeholder: string;
  cmdbar_empty: string;
  cmd_group_language: string;
  cmd_group_navigate: string;
  cmd_group_generate: string;
  cmd_focus_composer: string;
  cmd_focus_search: string;
  cmd_reset_preview: string;

  revise_placeholder: string;
  revise_busy: string;
  history_label: string;
  history_undo: string;
  history_redo: string;

  coach_open: string;
  coach_optimize: string;
  coach_target_label: string;
  coach_target_placeholder: string;
  coach_pages_label: string;
  coach_animation_label: string;
  coach_seo_label: string;
  coach_apply: string;

  history_panel_toggle: string;
  history_panel_current: string;
  history_entry_initial_prefix: string;
  history_entry_revision_prefix: string;

  quick_dark_mode: string;
  quick_add_faq: string;
  quick_add_pricing: string;
  quick_improve_ui: string;
  quick_convert_saas: string;
  quick_translate_prefix: string;
  quick_instruction_dark_mode: string;
  quick_instruction_add_faq: string;
  quick_instruction_add_pricing: string;
  quick_instruction_improve_ui: string;
  quick_instruction_convert_saas: string;
  quick_instruction_translate: string;

  deploy_download: string;
  deploy_instructions_title: string;
  deploy_instructions_body: string;

  error_boundary_title: string;
  error_boundary_body: string;
  error_boundary_reset: string;
}

export type Category = "all" | "new" | "popular" | "realestate" | "pro" | "ecommerce";

export type TemplateArt = "geo" | "serif" | "wellness" | "3d";

export interface TemplateCardData {
  id: string;
  /** Proper template name — intentionally not translated, like a product name. */
  title: string;
  metaKey: keyof TranslationDict;
  categories: Category[];
  art: TemplateArt;
}

export type NavIconKey =
  | "whitelabel"
  | "clients"
  | "billing"
  | "projects"
  | "outreach"
  | "credits"
  | "community"
  | "affiliate";

export interface NavLinkData {
  id: string;
  labelKey: keyof TranslationDict;
  icon: NavIconKey;
  badgeKey?: keyof TranslationDict;
  active?: boolean;
}
