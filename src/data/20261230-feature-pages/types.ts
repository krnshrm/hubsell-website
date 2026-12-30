// The platform pages added on 2026-12-30 (HUB-1073 to HUB-1076): Signals, AI assistants,
// Playbooks and LinkedIn automation. One file per page and language in this folder,
// `<slug>.<locale>.ts`, each exporting `page`. The layout (which app screen, which pieces)
// is in src/components/20261230-FeaturePage.astro, so the copy files hold words only.
//
// What a page may say comes from plans/hubsell-website/20261225-product-understanding.md in
// the skills repo: only what a customer can use on the day the page goes live, no supplier
// names, "Flow" and never "sequence".
export type FeatureSlug = 'signals' | 'ai-assistants' | 'playbooks' | 'linkedin-automation';

export interface FeatureHead { eyebrow: string; pre: string; accent: string; post: string }
export interface FeatureBlock {
  eyebrow: string; titlePre: string; titleAccent: string; titlePost: string;
  sub: string; points: string[]; note?: string;
  /** Text of the link under the points; where it leads is set in the component. */
  link?: string;
  /** What the app pieces beside the copy show, for screen readers. */
  alts: string[];
}
export interface FeaturePage {
  /** <title>; contains "hubsell", so no suffix is added. */
  title: string;
  metaDescription: string;
  /** Short name: eyebrow, breadcrumb and navigation label. */
  name: string;
  h1Pre: string; h1Accent: string; h1Post: string;
  sub: string;
  /** One line under the buttons: the plan the feature is part of. */
  plan?: string;
  /** Alt text of the app screen under the hero. */
  screenAlt?: string;
  blocks: FeatureBlock[];
  steps: FeatureHead & { items: { title: string; body: string }[]; note?: string };
  facts: FeatureHead & { items: { title: string; body: string }[] };
  /** Answers are HTML; links inside them carry the language prefix (/de/pricing/). */
  faq: FeatureHead & { items: { question: string; answer: string }[] };
  closing: { pre: string; accent: string; post: string; sub: string };
}
