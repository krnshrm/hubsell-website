// Feature availability matrix for the /pricing comparison table. Source: the
// founder's Pricing_features_list sheet (2026-07-09) plus the 2026-07-09 update
// round: sentence case throughout (only the first word and names capitalized),
// "AI nodes" and "Data nodes" renamed, and `soon: true` on every node the
// founder marked as coming soon. Ticks show the tier the node lands in.
// Labels stay English here and are translated on render (owner decision
// 2026-11-15): PricingComparison.astro passes each one through et(), so every
// visible label needs a key in embed-i18n.ts (de, nl) and in
// 20261114-1030-embed.{fr,es,pt}.ts, worded as the app's flowEditor.json and
// onboarding.json name the node or feature. Top-level category headers come
// from pricing-page.ts `groups`.
// t = [Start, Grow, Scale, Enterprise?]. Start is no longer sold or shown (owner
// decision 2026-12-20), but its column stays in the data so nothing is lost if it
// returns; the table renders Grow, Scale and Enterprise. Enterprise has everything
// in Scale, so a row without a fourth value shows Scale's value there. A row with
// `children` is a group with a static sub-header; all rows render expanded.
//
// TOGGLE CONVENTION: rows and groups commented out with // are built but not
// yet launched. Uncomment a row the day its feature ships and it appears in
// the table as live. To pre-announce instead, uncomment it AND add
// `soon: true`, which shows it with a localized coming-soon chip.

export interface PricingFeatureRow {
  label: string;
  t?: [boolean, boolean, boolean] | [boolean, boolean, boolean, boolean];
  soon?: boolean;
  children?: PricingFeatureRow[];
}
export type PricingCategoryKey = 'workflow' | 'crmsync' | 'datasrc' | 'support' | 'comingsoon';
export interface PricingFeatureCategory { key: PricingCategoryKey; children: PricingFeatureRow[] }

const y = true, n = false;

export const PRICING_FEATURES: PricingFeatureCategory[] = [
  {
    key: 'workflow',
    children: [
      { label: 'Triggers', children: [
        { label: 'Contact added to the flow', t: [y, y, y] },
        // { label: 'Track a LinkedIn post', t: [n, y, y] },
        // { label: 'Publish & track a LinkedIn post', t: [n, y, y] },
        // { label: 'Sales Navigator lead search', t: [n, y, y] },
        // { label: 'LinkedIn classic people search', t: [n, y, y] },
        // { label: 'Contact fills a form', t: [n, y, y] },
        // { label: 'Contact added to a list', t: [n, y, y] },
        // { label: 'Contact matches filter', t: [n, y, y] },
        // { label: 'Contact visits LinkedIn profile', t: [n, y, y] },
        // { label: 'Contact replies to outreach', t: [n, y, y] },
        // { label: 'Webhook', t: [n, n, y] },
      ]},
      { label: 'Outreach nodes', children: [
        { label: 'Email', t: [y, y, y] },
        { label: 'Follow-up email', t: [y, y, y] },
        { label: 'LinkedIn connection request', t: [y, y, y] },
        { label: 'LinkedIn connection request withdrawal', t: [y, y, y] },
        { label: 'LinkedIn profile visit', t: [y, y, y] },
        { label: 'LinkedIn direct message', t: [y, y, y] },
        { label: 'LinkedIn InMail', t: [y, y, y] },
        // { label: 'Like last post', t: [y, y, y] },
        { label: 'Tasks', t: [y, y, y] },
        // { label: 'Invite to follow company page', t: [n, y, y] },
        // { label: 'Invite to attend LinkedIn event', t: [n, y, y] },
      ]},
      // { label: 'AI nodes', children: [
      // { label: 'Prompt AI', t: [y, y, y] },
      // { label: 'Qualify with AI', t: [n, y, y] },
      // { label: 'Enrich with AI', t: [n, y, y] },
      // ]},
      // { label: 'Data nodes', children: [
      // { label: 'Check email address', t: [y, y, y] },
      // { label: 'Check LinkedIn URL', t: [y, y, y] },
      // { label: 'Enrich contact data', t: [n, y, y] },
      // { label: 'Update contact field', t: [n, y, y] },
      // { label: 'Sync to CRM', t: [n, y, y] },
      // ]},
      { label: 'Signals, companies and AI', children: [
        { label: 'Signals: monitors, people to review and fit score', t: [n, y, y] },
        { label: 'Company pages and organogram', t: [n, n, y] },
        { label: 'Your team’s LinkedIn connections at every company', t: [n, n, n, y] },
        { label: 'AI chat in the app', t: [n, y, y] },
        { label: 'Connect your own AI assistant', t: [y, y, y] },
      ]},
      { label: 'Flow control nodes', children: [
        { label: 'Follow-up conditions', t: [y, y, y] },
        // { label: 'Split branches', t: [y, y, y] },
        // Scale and up, as the app's plans set it (hs-contract flows.interflow_automation).
        { label: 'Move contact to flow', t: [n, n, y] },
      ]},
    ],
  },
  {
    key: 'crmsync',
    children: [
      { label: 'CRM sync contacts & accounts', t: [y, y, y] },
      { label: 'CRM sync tasks & activities', t: [n, y, y] },
      { label: 'Custom CRM sync', t: [n, n, y] },
    ],
  },
  {
    key: 'datasrc',
    children: [
      { label: 'Social prospecting', children: [
        { label: 'Prospects from a Sales Navigator lead search', t: [y, y, y] },
        { label: 'Prospects that react to a LinkedIn post', t: [y, y, y] },
        { label: 'Prospects that attended a LinkedIn event', t: [y, y, y] },
        { label: 'Prospects that follow a thought leader', t: [y, y, y] },
        { label: 'Prospects that changed job recently', t: [y, y, y] },
        { label: 'Prospects that follow a company page', t: [n, y, y] },
        { label: 'Prospects hiring for certain roles', t: [n, y, y] },
      ]},
      { label: 'Data processing', children: [
        { label: 'Email validation (incl. on catch-all domains)', t: [y, y, y] },
        { label: 'Phone number sourcing', t: [n, y, y] },
        { label: 'Custom data sourcing', t: [n, n, y] },
        { label: 'Custom signals built for your team', t: [n, n, n, y] },
        { label: 'Unlimited credits (fair use)', t: [n, n, n, y] },
      ]},
      { label: 'Enrichment and targeting', children: [
        { label: 'Event attendees', t: [n, y, y] },
        { label: 'Named accounts', t: [n, y, y] },
        { label: 'CRM enrichment', t: [n, y, y] },
      ]},
    ],
  },
  {
    key: 'support',
    children: [
      { label: 'Human chat based support', t: [y, y, y] },
      { label: 'Dedicated CSM', t: [n, n, y] },
    ],
  },
  // {
  // key: 'comingsoon',
  // children: [
  // { label: 'Publish to LinkedIn', t: [n, y, y] },
  // { label: 'Unified inbox', t: [n, y, y] },
  // ],
  // },
];
