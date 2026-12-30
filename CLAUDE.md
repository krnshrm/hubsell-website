# CLAUDE.md

Guidance for Claude Code when working in this repo.

## What this is

`hubsell-website` is the marketing site for hubsell.com, rebuilt from Webflow onto
Astro (static output) and deployed to Cloudflare Pages. It also serves `/de/`, `/nl/`,
`/fr/`, `/es/` and `/pt/` locale versions and a set of content collections (blog, glossary, knowledge
center, customer stories, comparisons, use-cases).

## What hubsell sells, and to whom

hubsell is a B2B outbound platform: live-sourced prospect data, coordinated email
and LinkedIn outreach, and automatic CRM sync to Salesforce, HubSpot, or Pipedrive.
It replaces the stack a revenue team would otherwise assemble from a data provider,
a sequencing tool, and a manual LinkedIn process.

Positioned against Apollo, ZoomInfo, Cognism, Lusha, Seamless, Outreach, and
Salesloft. The wedge is live sourcing at point of use rather than a static database,
plus email and LinkedIn in one flow.

Buyer: VPs of Sales, sales leaders, founders, and RevOps at B2B companies.
Users: SDRs and sales teams. Agencies are a distinct segment.

Berlin based, GDPR is a real selling point, and customers are concentrated in Europe.
Pricing is EUR only on the site (the USD/GBP toggle was removed 2026-09-30; larger
contracts can be quoted in other currencies in the offer): Grow from €4,320/year
(3 seats), Scale (from 5 seats) and Enterprise (from 10 seats) are custom and priced
only in the offer, plus a separate Sales Intelligence data product. Never publish a
Scale or Enterprise price. Start is no longer sold or shown (owner decision
2026-12-20; its column stays in `pricing-features.ts`). Solo (owner decision 2026-12-20) is shown as a
low strip under the three plan cards, without a price: "Request access" opens the
trial form with `?plan=solo`, which sends `plan: solo` with the request. Under it a second strip, "Done for you"
(owner decision 2026-12-30): hubsell's service team runs the customer's outbound under the
gtmWizards brand; "Talk to us" opens the demo form with `?plan=done-for-you`, which sends
`plan: done-for-you`. No price for it on hubsell.com, and no link to gtmwizards.com until that
site is live. Grow's card lists what it includes; Scale and Enterprise list only what they add
("Everything in Grow, plus:"), and Flows come back on a higher card only when that plan adds to
Flows (owner decision 2026-12-21). The lines follow the app's plans (hs-contract `plans.js`); a
feature that is not live in the app (AI steps, data steps) stays off the cards until it ships. This is a considered purchase,
not an impulse signup.

## What counts as a conversion

Main conversion: **a demo request** via `/book-a-call` (`DEMO_URL` and `SIGNUP_URL` in
`src/data/site.ts`, both pointing there).

Second conversion: **a trial request** via `/request-a-trial` (`REQUEST_TRIAL_URL`,
form `trial-request`, Plunk event `trial-request`). There is no self-serve trial
(owner decision 2026-12-20): trials go to people who reply to our outreach and to
those who ask on that page, and the team sets each one up. From 2026-10-14 until
that change the site's main button was "Start free trial" into the app's sign-up;
when comparing a window that straddles either date, say so rather than reporting the
change as a real movement.

In GA4, `src/scripts/track.ts` pushes `cta_click`, `form_start`, `form_error`, and
`form_submit_success` into dataLayer. `form_submit_success` on the relevant form is
the completion event. `form_error` is worth watching on its own: a spike there means
the corporate-email gate or Turnstile is rejecting real people.

**Confirmed 2026-09-05:** GTM container is `GTM-T6ZR38R` (account "hubsell"
`2965906746`, container `8854037`). Version 45 (then live) had no Custom Event
trigger and no GA4 event tag for any of `cta_click`, `form_start`, `form_error`,
or `form_submit_success` — the dataLayer pushes from `track.ts` were not
forwarded to GA4 at all.

**Updated 2026-09-06:** the fix (4 Custom Event triggers `CE - *` + 4 GA4 event
tags `GA4 - *`, all targeting measurement ID `G-5NPVYW5V3R`, plus the supporting
`DLV - *` variables) is **published as version 46**.

**Correction 2026-09-30:** publishing the container was not enough. The site itself
never loaded GTM: no `gtm.js` snippet in the live HTML, the built bundle, or any
commit of this repo. So the `track.ts` pushes went nowhere and GA4 did **not**
receive these events after 2026-09-06 either. The Webflow site carried the GTM
snippet; the Astro rebuild dropped it. Fixed 2026-09-30: `BaseLayout.astro` loads
`GTM_ID` (`src/data/site.ts`) on every page. Consent is handled **inside the
container** by the `CookieYes` tag (id 58, website key `f0478460196d57ee6ada1565`,
consent defaults denied for all regions); do not add a separate site-side banner.
The footer "Cookie settings" link reopens CookieYes via the `cky-banner-element`
class. Live container is **version 48** (2026-09-30): every tag requires a consent
type (`analytics_storage`: Google Tag, the 4 GA4 event tags, HotJar; `ad_storage`:
GADs-remarketing, Conversion Linker, LinkedIn Insight Tag), except CookieYes and
the `hubsell` chat widget, which load without consent by decision. `GA-universal`
was deleted. Privacy policy section 6.5.5 lists these services; keep it in step
with the container. Treat event data as real only from the production deploy that puts the
snippet live, and it covers only visitors who allow analytics. Known leftovers
in the container, harmless but worth a
cleanup: the native `Form Submission - Book a Call` trigger (id 55, Form ID
`wf-form-Book-a-call`) is orphaned — no tag fires on it; the UA tag `GA-universal`
(id 7) is dead; the `DLV - form_error_field` variable actually reads dataLayer key
`field`; and the GA4 tags map `page_path` to the built-in `{{Page Path}}` rather
than the pushed `page_path` value (same result, pushed value ignored).

`track.ts` also no longer hardcodes `/book-a-call`: `cta_click` now matches
against `SIGNUP_URL`/`DEMO_URL` from `src/data/site.ts` and reports which one
(`cta_destination`), so it keeps working unchanged the day `SIGNUP_URL` switches
to the real trial URL. See `docs/20260905-1015-GTM-ANALYSIS.md` for the full
tag/trigger inventory.

## What a good visitor looks like

The pattern that matters, in order:

1. Arrives from a B2B-relevant query or an in-depth guide
2. Does not bounce, reads more than one page
3. Reaches `/pricing`, ideally lingers there
4. Converts with a **company email address**, not a free provider

A session that touches pricing and then converts on a corporate domain is worth far
more than ten sessions that read a blog post and leave. Optimise analysis for that
path, not for total sessions.

Strong secondary signals: comparison pages (`/vs/*`), the solutions pages by team
and role, customer stories, and the platform pages. These sit close to the decision.

## Traffic we do not care about

Do not recommend chasing any of the following, and exclude them when judging whether
a page is performing:

- **Students and job seekers.** The glossary (66 terms) and parts of the blog pull
  people researching for coursework or interviews. High sessions, zero pipeline.
- **Free email providers.** Gmail, Outlook.com, Yahoo and similar are filtered at the
  form anyway. Traffic that would only ever convert on a free address is not a win.
- **B2C industries.** The product only works for companies selling to other
  businesses.
- **Markets we do not sell into.** Customers are concentrated in Europe, the site is
  localised for de, nl, fr (France), es (Spain) and pt-BR, the same variants as the app,
  and pricing is EUR-denominated
  at European B2B SaaS levels.
  **Target markets:** the 27 EU member states, plus the United Kingdom, Switzerland,
  Norway, the United States, Canada and Brazil (Brazil added 2026-11-12). Everything else is out of market: report it
  as one total and exclude it when judging a page. The GA4 (`countryId`) and GSC
  (`country`) code lists are in the site-analysis playbook (workspace skills repo,
  `.claude/skills/site-analysis/playbook.md`).

When a page has high impressions or sessions but the audience is one of the above,
the correct recommendation is usually to leave it alone or deprioritise it, not to
grow it. Say so plainly rather than proposing optimisations.

## What has already worked

**In-depth guides perform best.** Long, substantive content on outbound, deliverability,
and prospecting. That is the format to extend.

Short, thin, or generic posts are not worth producing. Neither is more glossary
volume, which already draws the wrong audience.

[TODO: add anything tried that clearly did not work, and anything deliberately
decided against, so it does not get suggested again.]

## How to analyse this site

Standard analyses run through the `/site-analysis` skill and its playbook, which live in
the workspace skills repo (`.claude/skills/site-analysis/`, moved out of this repo on
2026-11-15): weekly, with a reminder at the start of a chat when it is due. Reports are given
in the chat, and tasks are Jira tickets in the website-marketing epic HUB-567; nothing is
written into this repo.
The rules below apply to ad hoc questions too.

- Always pull real GSC and GA4 data before making a recommendation. Do not estimate.
- Default to the last 28 days and 20 rows unless told otherwise. Wider pulls waste
  context and rarely change the conclusion.
- Judge a page by whether it moves someone toward a corporate-email conversion, not
  by sessions or impressions alone.
- After pulling data, read the actual page source in `src/pages` or `src/data` before
  proposing a change. A recommendation that does not reference the real content is
  not useful.
- Propose changes as a diff on a branch. Merging to `main` is how work reaches
  production, but the Cloudflare deploy is manual (see "Deploy safety").
- Say when the data does not support a conclusion. "This is noise" is a better answer
  than a confident story about a 3 percent movement.
- GSC lags roughly two days. Do not read the last two days as a drop.

### Three data traps that have already produced a wrong analysis

These are not theoretical. Each one distorted a real pull on 2026-09-17.

1. **Normalising is mandatory; the property choice only helps.** Pull day-to-day
   marketing questions from the URL-prefix property `https://www.hubsell.com/`, which
   excludes `app.` and `staging.` at source. Keep `sc-domain:hubsell.com` too: it is
   the longer historical record and the only view that shows subdomain problems.
   Do NOT treat the property choice as the fix. The 2026-06-10 to 07-07 baseline pull
   was 100% `www` with no apex rows at all, and **33 pages were still split across
   multiple rows** by trailing slashes, for example `/insights/b2b-data-compliance` at
   13,528 impressions and `/insights/b2b-data-compliance/` at 482. A URL-prefix
   property removes only the apex cause; trailing slashes and query strings such as
   `?fbclid=` survive inside `www`. Always normalise (rule 2), whatever property you
   pull from.
   History: the URL-prefix property was found missing on 2026-09-17 and re-added the
   same day. Since the apex 301 was restored on 2026-09-17, apex rows in the domain
   property should decay on their own as Google recrawls.

2. **Normalise page URLs before ranking anything.** One post can appear as four rows:
   apex and `www`, each with and without a trailing slash, plus query-string variants
   such as `?fbclid=`. Ranking an un-normalised table is simply wrong. Strip the host,
   the query string and the trailing slash, then aggregate clicks and impressions and
   take an impression-weighted average position:

   ```python
   def norm(url):
       p = re.sub(r'^https?://(www\.)?hubsell\.com', '', url.strip())
       return p.split('?')[0].rstrip('/') or '/'
   ```

3. **Filter GA4 by `hostName`.** Property `338895211` receives both the marketing site
   and `app.hubsell.com`, because the app carries the marketing GA tag. In an 11-day
   export, 114 of 119 events were app pages. Any unfiltered GA4 number about "the
   site" is really a number about the app. Filter to `www.hubsell.com`, or move the
   app to its own property, which is the real fix. GA4 sub-properties are not an
   option here; they need GA4 360 and this property is Standard.

## Stack and locked decisions

- **Astro 7**, `output: 'static'`, `build.format: 'directory'`, `trailingSlash: 'ignore'`.
  Canonical URLs and the sitemap use trailing slashes.
- **Node 22** required (Astro 6+ needs an even major). Cloudflare Pages builds with
  `npm ci`, build command `npm run build`, output dir `dist`, `NODE_VERSION=22`.
- **Hosting:** Cloudflare Pages. Production does **not** auto-deploy on push.
  After pushing `main`, start the deploy by hand in the Cloudflare Pages
  dashboard (**hubsell-website, Deployments, Create deployment**, branch `main`);
  a push on its own changes nothing live.
- **Forms:** one Cloudflare Pages Function, `functions/api/subscribe.ts`, which calls
  Plunk. No SSR adapter. Do not add `@astrojs/cloudflare` unless a page genuinely
  needs server rendering.
- **Assets:** Cloudflare R2 at `assets.hubsell.com` (EU bucket `hubsell-assets`).
  Claude never holds R2 credentials; the repo owner runs uploads locally.
- **Content collections** live in `src/content.config.ts` (not `src/content/config.ts`).
  `glob()` loaders; entries have `entry.id`, there is no `entry.slug`; render bodies
  with `render(entry)` from `astro:content`. `getCollection()` order is not
  guaranteed, so sort explicitly with a code-point compare (not `localeCompare`).
- Migrated blog and customer-story bodies are stored as **raw HTML inside `.md`
  files** and rendered with `set:html`, not through Markdown. Use-cases and glossary
  bodies are real Markdown rendered the normal way.
- CRM names allowed in copy: Salesforce, HubSpot, Pipedrive only.
- Phone numbers (owner decision 2026-12-30): hubsell does not offer phone numbers as data (no
  mobile numbers, direct dials or phone finder), so no page promises them. Phone as a channel
  stays: a call step creates a call task in the CRM.
- Links (2026-10-15): every URL the site prints ends in "/" and uses https://www.hubsell.com,
  in links, meta tags and JSON-LD. `src/middleware.ts` enforces this in dev and in the build;
  write new links with the slash anyway.
- CRM sync (confirmed 2026-10-15): one-way, from hubsell into the CRM. Contacts are pushed
  by hand or by rule, fields are mapped, existing records are matched (no duplicates), and
  CRM contacts can be suppressed before outreach. Never call it two-way until it ships.
- `SIGNUP_URL` in `src/data/site.ts` points at `/book-a-call` and stays there: there is
  no self-serve sign-up (2026-12-20). Older "Book a demo" links still read it.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # "prebuild" (scripts/check-email-rules.mjs), astro build -> dist/, then "postbuild" (term check)
npm run preview
npm run check:email   # email-domain rule self-test, standalone
npm run check:terms   # app terms and form of address in the built pages (runs after every build)
npm run terms         # regenerate the app term list from ../hubsell-client (origin/main)
```

`prebuild` fails the build if the installed `hs-block` version is behind what
`package.json` asks for (a git dependency; plain `npm install` will not re-resolve
it). See `docs/BLOCKING-DOMAINS.md`.

## Repo layout

```
src/
  pages/                 route files = URLs. Thin shells: meta + data lookup + body component.
    de/  nl/             locale copies of the routes that are translated
    *.md                 legal pages and the AI info page (rendered via LegalLayout)
    **/[slug].astro      collection detail routes (insights, glossary, knowledge, vs, use-cases, customerstories)
  layouts/               BaseLayout (head, SEO, nav, footer, theme), PageLayout, KnowledgeLayout, LegalLayout
  components/            section and body components (Hero, Faq, PlatformDetail, SolutionDetail, ...)
    knowledge/           knowledge-center chrome
  content/               markdown collections (see below)
  content.config.ts      zod schemas for every collection; build fails on bad frontmatter
  data/                  copy and structured content as .ts (site.ts, navigation.ts, seo.ts,
                         faqs*, home*, platform*, solutions*, testimonials*, pricing*, *-i18n.ts)
  i18n/                  ui.ts (chrome dictionary + translatedRoutes), utils.ts, pages.ts
  scripts/               client scripts: form-guard.ts, motion.ts, track.ts
  styles/global.css      design tokens and the .sec / .wrap / .button system
  embeds/                raw Webflow widget exports, kept only as reference (not built)
functions/api/subscribe.ts   the only server-side code
public/                  _redirects, _headers, robots.txt, llms.txt
scripts/*.mjs            one-off Node utilities run by hand; nothing on the site imports them
docs/                    working documentation (see index at the end)
```

### Where pages live

- Every file in `src/pages/` is one URL. English routes have no prefix; `src/pages/de/*`
  and `src/pages/nl/*` are thin copies that render the same components with a locale.
- Untranslated `/de/` and `/nl/` paths are generated as small redirect stubs
  (noindex, canonical to English), so nothing 404s. A real file at the same path
  replaces the stub.
- Route files stay thin: pull copy from `src/data/`, pull collection entries via
  `getCollection()`, hand off to a body component.
- Redirects are path-level in `public/_redirects`. The apex to www redirect is a
  Cloudflare Redirect Rule in the dashboard, not in this repo.

### Where content lives

Collections under `src/content/`, each with a zod schema in `src/content.config.ts`.
The folder name must exactly match the camelCase collection key in the config.

| Collection | Folder(s) | Body format | Source |
|---|---|---|---|
| Insights (blog), 87+ posts | `insights/` | raw HTML | migrated from Webflow, English only |
| Knowledge center | `knowledge/` | raw HTML | drafted in Confluence (space HKB), then repo is source of truth |
| Customer stories | `customerstories/`, `…De/`, `…Nl/`, `…Fr/`, `…Es/`, `…Pt/` | raw HTML | migrated from Webflow |
| Comparisons (`/vs/*`) | `comparisons/`, `…De/`, `…Nl/`, `…Fr/`, `…Es/`, `…Pt/` | named HTML sections | migrated from Webflow |
| Use-cases | `usecases/`, `…De/`, `…Nl/`, `…Fr/`, `…Es/`, `…Pt/` | Markdown | authored in-repo |
| Glossary, 66 terms | `glossary/`, `…De/`, `…Nl/` | Markdown (4 fixed H2 sections) | authored in-repo |

Locale collections use the same schema and the same slugs as their English
counterparts, in a parallel folder.
The Fr, Es and Pt folders of customer stories, comparisons and use-cases (HUB-609)
are still copies of the English text; their routes are not built until translated.

## Internationalisation

- Astro built-in i18n. `locales: ['en','de','nl','fr','es','pt']`, `defaultLocale: 'en'`,
  `prefixDefaultLocale: false`, `fallbackType: 'redirect'`, every locale falls back to `'en'`.
- Live locales: **en** (base) and, with the same 109 pages each, **de**, **nl** and (since
  2026-11-15) **fr**, **es**, **pt**: every page except the blog, the knowledge center and the
  legal pages. A locale URL that is not in `translatedRoutes` is a redirect stub to English.
- The blog, the knowledge center and the legal pages stay English in every locale for now
  (served via fallback). Blog translation is postponed with no date (owner, 2026-11-15); the
  legal pages stay English for good (owner, 2026-11-15).
- `src/i18n/ui.ts` holds `translatedRoutes` (drives hreflang, the sitemap filter in
  `astro.config.mjs`, and the language switcher) and the chrome dictionaries.
- Internal links go through `localizedHref(locale, '/path')`.
- `embed-i18n.ts` keys off the exact English string; when you edit an English string
  that passes through `et()`, move the de and nl keys in the same change.
- **The website follows the app** (owner decision 2026-11-13): same form of address and the
  same terms as hubsell-client's message files (`src/i18n/messages/<locale>/`). When in
  doubt, ask the owner. The German and Dutch copy was rewritten to these rules on
  2026-11-14. Customer stories are interviews and keep the customer's own words.
- de: formal "Sie" (as in the app; replaces the third-person rule of 2026-10-13).
  Customer quotes stay as said. Lowercase "hubsell", German number and date formatting.
  nl: informal "je"/"jouw" (as in the app; replaces formal "u"/"uw"), decimal comma,
  specific terms kept in English (see `docs/HANDOFF.md` and `docs/SITEMAP.md` for the
  full term lists).
  fr: French from France, "vous"/"votre". es: Spanish from Spain, "tú". pt: Brazilian
  Portuguese, "você". Spelling, vocabulary and number/date formats follow those countries.
- Formats for fr, es and pt (2026-11-13), the same as the app's `Intl` output:
  fr: `120 €`, `4 320 €` (space as thousands separator, decimal comma), `95 %`,
  dates as "13 juin 2026", a non-breaking space before `:` `;` `?` `!`, quotes « ».
  es: `120 €`, `4.320 €` (decimal comma), `95 %`, dates as "13 de junio de 2026",
  opening `¿` and `¡`.
  pt: `€ 120`, `€ 4.320` (decimal comma), `95%`, dates as "13 de junho de 2026",
  Brazilian spelling and words (contato, usuário, equipe, tela, arquivo, registro).
  In all three: lowercase "hubsell", sentence case headings, plan names (Start, Grow,
  Scale) and "Flow" stay as they are.
- **Where fr, es and pt copy lives** (2026-11-14): one file per language and area, named
  `20261114-1030-<area>.<locale>.ts`: in `src/data/` `home`, `faqs`, `platform`, `solutions`,
  `pricing-page`, `integrations`, `embed` (widget texts keyed by the English text), and in
  `src/i18n/` `ui` (navigation, footer, buttons) and `pages` (contact, book a call, FAQs,
  reviews, use cases, comparisons, customer stories). They started as copies of the English
  text. The getters (`getHome`, `getFaqs`, `getPlatform`, `getSolutions`, `getPricingPage`,
  `getIntegrationsPage`, `et`, `useTranslations`, the `pages.ts` accessors) pick them up. A
  language's page only exists once its route file is in `src/pages/<locale>/` and its path
  is in `translatedRoutes`. de and nl keep their older files (`home.de.ts`, `EN/DE/NL` blocks).
- **App terms** (2026-11-13): `docs/20261113-1401-APP-TERMS.md` lists the app's word for
  each product term in all six languages. It is generated from hubsell-client's message
  files by `npm run terms` (which terms: `scripts/20261113-1401-app-terms.config.mjs`);
  run it again when the app's messages change. Use the word in that list. Where the
  older term lists in `docs/HANDOFF.md` and `docs/SITEMAP.md` say something else, the
  app's word wins.
- **English terms that stay English** (owner decision 2026-12-30): a word is chosen by what
  other sales software sites in that language use, and a term that is widely used in its English
  form is not translated. The fit score of a signal is "Fit-Score" in German and "fitscore" in
  Dutch (the app's Dutch word; the app's German still says "Passungswert").
- **Term check:** `npm run build` ends with `scripts/20261113-1401-check-app-terms.mjs`
  ("postbuild"), which reads the built pages under `dist/<locale>/` for words to avoid
  (`avoid` in the config), the wrong form of address and European Portuguese. Findings
  fail the build for the languages in `enforce` (all five translated languages since
  2026-11-14, when the German and Dutch copy had been rewritten to "Sie" and "je"). Text that is right as
  it is (a customer quote, a competitor's "sequence") goes into `allow` with the reason.
  `npm run check:terms -- --pairs` also compares each translated page with its English
  page and lists where the English uses an app term and the translation uses another
  word; that list never fails a build.
- **English text check:** the same script then reports text on translated pages that
  reads as English: a sentence, title, meta description, alt or aria-label with two or
  more common English words (the, and, your, you, with, for, our, we, is, are, to, of)
  and none of the language's own common words. Names that stay English (plan names,
  "Pay as you go", "Sales Intelligence", "LinkedIn") are cut out first; the lists are
  `english` in the config. It is report only (a count per language after every build;
  `npm run check:terms` lists the text); `npm run check:terms -- --strict-english`
  fails on any. Expected today: 0 in every language (the pricing table's node names
  are translated since 2026-11-15, owner decision).
- **Language tags** (`langTags` and `ogLocales` in `src/i18n/ui.ts`): `<html lang>`,
  hreflang, the sitemap's alternates and JSON-LD `inLanguage` use `en`, `de`, `nl`,
  `fr`, `es` and `pt-BR` (fr and es without a region so speakers outside France and
  Spain match too); `og:locale` uses `en_GB`, `de_DE`, `nl_NL`, `fr_FR`, `es_ES`, `pt_BR`.

## Forms and the server function

- Components (`WaitlistForm`, `BookCallForm`, `RequestForm`, `SolutionEmailCta`) POST
  JSON to `/api/subscribe`, the one Cloudflare Pages Function in `functions/`. It
  re-validates every field server-side and forwards a clean event to Plunk.
- The forms carry anti-bot and email-domain protection. Do not describe the
  mechanism here (this repo is public); see `docs/BOT-PROTECTION.md` for how it
  works and `docs/BLOCKING-DOMAINS.md` for the email-domain rules.
- Production env vars (set in the Cloudflare Pages dashboard, never in the repo):
  `PLUNK_PUBLIC_KEY` (pk_, `/v1/track`), `PLUNK_SECRET_KEY` (sk_, `/v1/send` team
  alerts), `PLUNK_API_BASE=https://next-api.useplunk.com` (the classic host returns
  401), `NOTIFY_EMAIL`, `TURNSTILE_SECRET_KEY`. The public Turnstile site key is in
  `src/data/site.ts`.

## Assets (R2)

- Live under `assets.hubsell.com`, EU bucket `hubsell-assets`. Prefixes: `insights/`,
  `avatars/`, `customers/`, `logo/`, `logos/`, `brand/`.
- Claude never holds R2 credentials. To add assets, prepare a manifest JSON
  (`{ sourceUrl, key, contentType, prefix }` entries) in the repo root and hand it
  to the repo owner, who runs `node scripts/migrate-from-manifest.mjs --manifest <file>`
  locally (idempotent). `scripts/migrate-assets.mjs` is the older Webflow-CDN
  crawler and reference rewriter.

## Design system

Full system in `src/styles/global.css`. Colours come from the hubsell style guide
(`~/Coding/hubsell-styleguide`): `src/styles/20261011-2350-hubsell-tokens.css` is a
verbatim copy of `hubsell-styleguide/tokens/hubsell-tokens.css`, the 2022 app palette.
Do not edit the copy; change the style guide and copy the file over again.
`docs/hubsell-style-guide.html` predates the 2026-10-11 switch to the app palette.

- Section classes: `.sec--paper` (light blue-grey tint), `.sec--sand` (white),
  `.sec--navy` (navy `#192341`). `.sec--esp` renders the same navy since
  2026-10-12; the Dark Blue `#37415A` section fill is no longer used (it stays
  only as the card colour on navy). Theme-aware via role tokens
  `--sec-bg/-tx/-bd/-card`.
- Navy panels (2026-10-13): from 1024px wide in landscape, every navy section that
  is a direct child of `<main>` renders as a rounded panel, at most 1240px wide, on the
  colour of the section before it. Phones and portrait tablets keep full-width navy.
  The rules are at the end of `global.css`.
- Highlight colour (2026-10-13): one coral family. `--hl` (logo coral) for fills and
  large text, `--hl-ink` for small text on light, `--hl-soft` for tag and chip fills.
  Fills carry navy text. The flow demo keeps the app's own colours.
- CTA (`--cta-bg`, `--cta-tx`): the style guide's primary button. Navy `#192341`
  with white text on light sections, white with navy text on navy sections.
- CTA group (2026-12-20): every hero and closing CTA uses `CtaGroup.astro`: Book a demo
  (primary, `DEMO_URL`), Request a trial (outline, `REQUEST_TRIAL_URL`) and a "See
  pricing" link (hidden on /pricing
  and in the homepage hero, which shows the two buttons only). The nav button is Book a demo.
  Nothing on the site links to the app's sign-up.
- Connect Claude (2026-12-11): `20261211-1500-ConnectClaude.astro` is the section "Run hubsell
  from Claude" on `/integrations` and every platform page (on the homepage the AI chat
  section replaced it on 2026-12-23, see "Homepage" below). Its button "Connect Claude" opens the guide (`CONNECT_AI_URL` in `src/data/site.ts`),
  with Request a trial as the outline button; `track.ts` counts it as `cta_click` with
  `cta_location` "connect-claude". Claude is named first, the other assistants in the line
  below (owner decision 2026-12-11). The homepage hero carries the same link as a pill above
  the headline (`.mh__ai` in `20261223-HomeHero.astro`), worded for any assistant: "Connect your AI assistant"
  (owner 2026-12-12). Copy for all six languages:
  `src/data/20261211-1500-connect-claude.ts`; its claims repeat the guide and `/integrations`.
- Homepage (2026-12-23, HUB-1003): `20261223-HomeBody.astro` holds the sections for all six
  languages, copy in `src/data/20261223-home-signals.ts`. Under the hero a browser window
  shows the app's own screens in eight tabs (Define, Detect, Enrich, Organise, Target, Convert,
  Iterate, Log; Define is the Playbooks page, added 2026-12-29): 4 seconds each with a fill line, hover pauses, a click opens a tab and the
  timer carries on. Then Signals, Accounts and Outreach sections with full-size pieces of the
  app, and the AI chat section. The screens are images per language in
  `public/20261223-home/<locale>/` with their sizes in `src/data/20261223-home-shots.json`;
  they are rendered from hubsell-client components with sample data by
  `plans/mockups/render/website-visuals/` in the workspace skills repo (`build.mjs`,
  `fragments.py`, then `export.py`, which also writes a 1440 px `-1x` copy of each tab screen
  for the srcset). Render them again when the app's screens change. They stay in `public/`
  rather than on R2 (Karan, 2026-12-23: whichever is faster): same origin as the page, so the
  first screen needs no second connection to assets.hubsell.com, and they deploy with the page
  that uses them. Name nothing on the homepage that has not shipped.
- Platform pages of 2026-12-30 (HUB-1073 to HUB-1076): `/platform/signals/`,
  `/platform/ai-assistants/`, `/platform/playbooks/` and `/platform/linkedin-automation/`, in six
  languages. One body component, `20261230-FeaturePage.astro`, which shows the homepage's app
  screens and pieces (`public/20261223-home/<locale>/`), so these pages have no drawn widgets and
  change with the next render. Which screen and pieces a page shows is in the component
  (`LAYOUT`); the copy is one file per page and language in `src/data/20261230-feature-pages/`
  (`<slug>.<locale>.ts`). A page says only what a customer can use that day: check the product
  understanding in the workspace skills repo (`plans/hubsell-website/`) and Jira before adding a
  feature to one. The platform overview lists them from their own name and description.
- Accent text (`--accent-on`): `--hl-ink` on light sections, `--hl` on navy sections.
- Status: success `#289B9B`, warning `#FEC65D`, error `#E86250`, with `-muted`
  fills and `-strong` text from the tokens file.
- Fonts: Lexend (headings), Instrument Sans (body), Newsreader (serif) on blog and
  legal only.
- Page titles and eyebrows (2026-10-14): every H1 is Lexend regular with tight
  tracking, the homepage hero's style. `.heading_hero` on landing pages,
  `.heading_page` on documents (legal, blog posts, knowledge base). Section headings
  stay semibold. All eyebrows are one style (muted, semibold, uppercase); coral is
  only for highlighted words, so `.eyebrow.is-accent` no longer changes colour.
- Line breaks (2026-10-15): no heading line may hold only one or two words. All
  headings, eyebrows and subheadings use `text-wrap: balance`; body text uses
  `text-wrap: pretty` (no single word on a last line). Rules at the end of
  `global.css`; do not override them per component.
- Blog covers (2026-10-22): posts have no images. Cards show a topic cover
  (`src/components/20261022-1202-TopicCover.astro`): navy, with the post's first topic
  (one colour for every topic, owner decision 2026-10-22), and the post header shows
  the same topic as a navy badge. Display labels live in
  `src/data/20261022-1202-blog-topics.json`. Social images are generated before every build by
  `scripts/20261022-1202-og-images.mjs` (Satori) into `public/og/insights/`
  (git-ignored); run `npm run og` to see them in dev. A post with no topic shows
  "B2B sales".
- Layout wrapper: `.wrap` (max-width 1100px default).
- Light only. Dark mode was removed on 2026-10-12: `BaseLayout.astro` pins
  `data-theme="light"` and clears any saved choice, and the theme toggle is gone.
  The `[data-theme="dark"]` rules left in CSS no longer apply. Reduced motion is
  respected everywhere.
- Scoped `<style>` does not reach `set:html` / `<Content />` markup; wrap those
  selectors in `:global()`.

## Deploy safety

- Merging to `main` is how work reaches production, but the deploy is **manual**:
  Cloudflare Pages does not build on push. Do in-progress work on a branch.
- Merge procedure: on the branch, `git status` clean, `npm run build` green at the
  expected page count, eyeball the branch preview. Then `git checkout main`,
  `git pull`, `git merge <branch>`, `npm run build` again, `git push origin main`,
  then start the deploy in the Cloudflare Pages dashboard (**Deployments, Create
  deployment**, branch `main`) and wait for the build to go green.
- Rollback: Cloudflare Pages "Rollback to this deployment", or
  `git revert -m 1 <merge-sha> && git push`.
- Run `git status` before committing; `git add .` sweeps up unrelated working-tree
  changes.

## House style for anything Claude writes

- British English (2026-10-15), -ise spelling: personalise, organisation, optimise, behaviour,
  colour, centre, programme, enrol, towards, per cent, dates as 13 June 2026. Keep URLs and
  slugs as they are (/platform/personalization), schema.org types (Organization), product
  and plan names, and verbatim content (blog posts, legal text, customer quotes).
- No em dashes. No AI-sounding words (seamless, elevate, leverage, robust,
  streamline, unlock, end-to-end, and similar). Plain, clear language. Spell out
  ranges ("3 to 6"). No em dashes anywhere in the site, comments and migrated content
  included (owner decision 2026-10-15): use a comma, a colon or brackets instead.
- Translations follow the same no-buzzword rule in the target language; do not carry
  an English buzzword across as a loanword.
- Product terms (2026-10-15): hubsell's outreach automation is a **Flow** (plural
  Flows), never a "sequence". de: "der Flow" ("in einem Flow", "einen Flow"; not "Ablauf" or "Sequenz"); nl: "de
  flow". Keep "sequence", "sequencing" and "sequencer" only for competitors and the
  tool category (Outreach and Salesloft as "email sequence tools", the "Sequencer"
  tool chip, the "Email sequencing" row in comparison tables, the glossary entry).
- Migrated content (blog bodies, legal text, testimonials): the English stays
  verbatim, punctuation included.
- Comments explain why a thing is the way it is, not how the language or framework
  works. Assume the reader knows Astro, TypeScript and CSS. The teaching comments
  that used to head every file were removed on 2026-09-22; do not reintroduce them.
- Explain concepts before commands. One action per step. No assumed knowledge of
  git, npm, or the terminal.
- Every new file Claude creates in this repo, including a `docs/` reference meant to
  be updated in place, is named `YYYYMMDD-HHMM-NAME`. Existing plain-named docs
  (`HANDOFF.md`, `SITEMAP.md`, `BOT-PROTECTION.md`, and similar) keep their names;
  do not rename them to add a timestamp.

## Working with the GA4 MCP tools

Google Analytics 4 is reachable through the `mcp__analytics-mcp__*` tools.

**Claude Code specific:** in this harness the tools are deferred; load a schema with
`ToolSearch("select:<tool_name>")` before the first call. A session running the same
MCP server elsewhere (e.g. Claude Desktop) may not defer tools and can skip this.

**Property:** `properties/338895211` ("hubsell-website - GA4"), account
`accounts/64483174`, time zone Europe/Berlin, currency USD, GA4 Standard, created
2022-10-25. Pass the id as either `338895211` or `properties/338895211`.
(`get_account_summaries` also lists a Chrome Web Store developer property,
`properties/528248620`, which is not editable and not relevant here.)

Tools:

| Tool | Use |
|---|---|
| `get_account_summaries` | list accounts and properties |
| `get_property_details` | property metadata |
| `run_report` | the main reporting call: dimensions x metrics over date ranges |
| `run_realtime_report` | last 30 minutes |
| `run_funnel_report` | funnel steps |
| `run_conversions_report` | conversions, ad cost, and ROAS with an attribution model; use instead of `run_report` for these |
| `get_custom_dimensions_and_metrics` | list the property's custom defs before using them |
| `list_property_annotations`, `list_google_ads_links` | context |

`run_report` notes:

- Field names are **snake_case** (protobuf), not the camelCase in Google's REST docs.
  Option keys like `start_date` and `metric_name` are snake_case; dimension and
  metric name *values* are the GA4 API names (`landingPagePlusQueryString`,
  `engagementRate`).
- `date_ranges` is a list, e.g. `[{"start_date": "28daysAgo", "end_date": "yesterday"}]`.
  Relative forms `NdaysAgo`, `yesterday`, `today` work.
- Sort with `order_bys`, e.g. `[{"metric": {"metric_name": "sessions"}, "desc": true}]`.
- Common dimensions: `landingPagePlusQueryString`, `pagePath`, `sessionDefaultChannelGroup`,
  `country`, `deviceCategory`, `date`. Common metrics: `sessions`, `totalUsers`,
  `screenPageViews`, `engagementRate`, `averageSessionDuration`, `conversions`.
- `(not set)` rows in a landing-page report are sessions with no captured landing
  page (direct, consent-blocked, API pings); expect a low engagement rate on that row.

Example (top landing pages by sessions, last 28 days):

```
run_report(
  property_id = 338895211,
  date_ranges = [{"start_date": "28daysAgo", "end_date": "yesterday"}],
  dimensions  = ["landingPagePlusQueryString"],
  metrics     = ["sessions", "engagementRate"],
  order_bys   = [{"metric": {"metric_name": "sessions"}, "desc": true}],
  limit       = 20,
)
```

## Working with the GSC MCP tools

Google Search Console is reachable through the `mcp__gscServer__*` tools.
`get_capabilities` prints the tool list and auth status; `reauthenticate` fixes auth
errors.

**Claude Code specific:** in this harness these tools are also deferred; load
schemas with `ToolSearch` first. Skip this on a session running the same MCP server
without Claude Code's tool deferral.

**Properties** (both `siteOwner`):

- `sc-domain:hubsell.com` — domain property, covers every subdomain and protocol
  (`www`, apex, `app.`, `staging.`). Use this and filter by page to look at a
  specific subdomain.
- `https://www.hubsell.com/` — URL-prefix property, the marketing site only.

Pass the string exactly as above as `site_url`.

Tools:

| Tool | Use |
|---|---|
| `list_properties` | confirm the exact `site_url` strings |
| `get_site_details` | verification / ownership |
| `get_search_analytics` | top queries or pages: clicks, impressions, CTR, position (`dimensions` = query, page, device, country, date, or comma-separated) |
| `get_performance_overview` | summary for a period |
| `compare_search_periods` | period over period |
| `get_search_by_page_query` | queries driving traffic to one page |
| `get_advanced_search_analytics` | filtered by country / device / query / page, paginated beyond 500 rows |
| `inspect_url_enhanced`, `batch_url_inspection` (<=10), `check_indexing_issues` | crawl / index status |
| `get_sitemaps`, `list_sitemaps_enhanced`, `manage_sitemaps` | sitemaps (submitted sitemap is `https://www.hubsell.com/sitemap-index.xml`) |

Notes:

- GSC data lags roughly two days; `days` counts back from the most recent complete day.
- `get_search_analytics` fills the row count to `row_limit` with zero-click rows once
  the clicked queries run out, and those trailing rows come back alphabetically, not
  ranked. Use `get_advanced_search_analytics` if you need the zero-click tail ranked
  by impressions.
- Ongoing SEO context and known issues (a 2026-07 Googlebot 403 incident, the
  redirect and 404 reports, app/staging canonicals) are in
  `docs/20260724-1520-SEARCH-CONSOLE.md`. Read it before acting on any indexing
  question.

## Docs index

| File | Contents |
|---|---|
| `docs/HANDOFF.md` | status, backlog, standing rules, locked decisions. The most complete single reference. |
| `docs/SITEMAP.md` | per-page site map, migration history, full i18n term lists |
| `docs/20261113-1401-APP-TERMS.md` | the app's word for each product term in six languages (generated, with `docs/20261113-1401-app-terms.json` for the check) |
| `docs/20260724-1425-CODEBASE-FLOWCHART.md` | Mermaid maps of the build and render flow |
| `docs/20260724-1520-SEARCH-CONSOLE.md` | GSC state, the 403 incident, indexing reports |
| `docs/BOT-PROTECTION.md` | honeypot, fill time, Turnstile, Cloudflare bot settings |
| `docs/BLOCKING-DOMAINS.md` | how to block an email domain, the build guard |
| `docs/KNOWLEDGE-CENTER.md` | knowledge-center build and Confluence/Scribe content pipeline |
| `docs/hubsell-style-guide.html` | visual style reference (partly superseded by code) |
| `docs/20261015-1229-PLATFORM-REDESIGN.md` | platform pages redesign: section pattern, heading rules, status per page |
| `docs/20261013-1138-KEYWORD-TARGETS.md` | which page owns which keyword, the on-page placement standard, the internal linking structure (and a checklist that it survived), and the Search Console check with its 2026-10-13 baseline |
| `docs/20260922-1415-SESSION-HANDOFF.md` | state at the close of the 2026-09-22 session: what is unpushed, what is open, why the fragmented stack is built the way it is |
