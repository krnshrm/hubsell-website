import { SIGNUP_URL, DEMO_URL, REQUEST_TRIAL_URL, CONNECT_AI_URL } from '../data/site';

type Params = Record<string, string | number | undefined>;

/** Push one event into the GTM dataLayer. Safe to call anywhere. */
export function track(event: string, params: Params = {}): void {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

// ------------------------- automatic cta_click ----------------------------
// One delegated listener on the document catches every CTA site-wide, so new
// CTAs are tracked without code changes as long as they point at SIGNUP_URL
// or DEMO_URL. Matching against those constants (instead of a hardcoded
// path) is what keeps this working across the SIGNUP_URL switch: a
// same-origin destination matches locale variants (/de/book-a-call), and a
// future cross-origin destination (e.g. https://app.hubsell.com/signup) is
// matched by exact origin + path instead.

const CTA_DESTINATIONS = [SIGNUP_URL, DEMO_URL, REQUEST_TRIAL_URL, CONNECT_AI_URL];

// The build hook in astro.config.mjs rewrites internal hrefs to the
// trailing-slash form (/book-a-call/), while the constants in site.ts have no
// slash. Compare both sides without it, or no CTA ever matches.
function withoutTrailingSlash(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

function localeStrippedPath(pathname: string): string {
  return pathname.replace(/^\/(de|nl|fr|es|pt)(?=\/|$)/, '') || '/';
}

function matchedCtaDestination(a: HTMLAnchorElement): string | null {
  let hrefUrl: URL;
  try { hrefUrl = new URL(a.href, location.origin); } catch { return null; }
  for (const dest of CTA_DESTINATIONS) {
    let destUrl: URL;
    try { destUrl = new URL(dest, location.origin); } catch { continue; }
    if (hrefUrl.origin !== destUrl.origin) continue;
    const sameSite = destUrl.origin === location.origin;
    const hrefPath = withoutTrailingSlash(sameSite ? localeStrippedPath(hrefUrl.pathname) : hrefUrl.pathname);
    const destPath = withoutTrailingSlash(destUrl.pathname);
    if (hrefPath === destPath) return sameSite ? destPath : destUrl.origin + destPath;
  }
  return null;
}

function ctaLocation(a: HTMLElement): string {
  // Optional explicit override: wrap any area in data-cta-location="...".
  const tagged = a.closest<HTMLElement>('[data-cta-location]');
  if (tagged?.dataset.ctaLocation) return tagged.dataset.ctaLocation;
  // The nav CTAs sit in the site <header class="nav">, outside its <nav> element.
  if (a.closest('header.nav, nav')) return 'nav';
  if (a.closest('footer')) return 'footer';
  if (a.closest('[class*="hero"]')) return 'hero';
  if (a.closest('[class*="pricing"]')) return 'pricing';
  return 'content';
}

function onDocumentClick(e: MouseEvent): void {
  const target = e.target as HTMLElement | null;
  const a = target?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!a) return;
  const destination = matchedCtaDestination(a);
  if (!destination) return;
  track('cta_click', {
    cta_destination: destination,
    cta_location: ctaLocation(a),
    cta_text: (a.textContent || '').trim().slice(0, 80),
    page_path: location.pathname,
  });
}

// ------------------------- automatic form_start ---------------------------
// Fires once per form element on the first keystroke or selection. A WeakSet
// remembers which forms already fired; after a client-side navigation the
// forms are new DOM nodes, so each page gets a fresh start event. Correct.

const startedForms = new WeakSet<HTMLFormElement>();

function formId(form: HTMLFormElement): string {
  // WaitlistForm and RequestForm carry the name on a data-form wrapper.
  const holder = form.closest<HTMLElement>('[data-form]');
  if (holder?.dataset.form) return holder.dataset.form;
  // The two remaining forms are identified by their component class.
  if (form.classList.contains('bcf-form')) return 'book-a-call';
  if (form.classList.contains('secta-form')) return 'sdr-partial';
  return 'unknown';
}

function onFirstInput(e: Event): void {
  const form = (e.target as HTMLElement | null)?.closest?.('form');
  if (!form || startedForms.has(form)) return;
  startedForms.add(form);
  track('form_start', { form_id: formId(form), page_path: location.pathname });
}

// Document-level listeners survive Astro client-side navigation, so they are
// bound exactly once. Capture phase so no component can swallow the events.
document.addEventListener('click', onDocumentClick, true);
document.addEventListener('input', onFirstInput, true);

// ------------------------- first-touch attribution ------------------------
// Landing page and source sent with every form submission, so a lead in Plunk
// can be traced to the page and channel that brought the visitor in.
// The site has no client router, so remembering the landing page across page
// loads needs sessionStorage. That counts as analytics storage, so it is only
// written once the visitor has accepted analytics in CookieYes. Without that
// consent, a submission still carries this page's values when this page is
// clearly the entry page (external referrer or campaign parameters), and empty
// values otherwise, never a guess.

const FIRST_TOUCH_KEY = 'hs_first_touch';

export interface FirstTouch {
  landing: string;
  source: string;
}

declare global {
  interface Window {
    getCkyConsent?: () => { categories?: { analytics?: boolean } };
  }
}

function analyticsAllowed(): boolean {
  try {
    return window.getCkyConsent?.().categories?.analytics === true;
  } catch {
    return false;
  }
}

function readFirstTouch(): FirstTouch | null {
  try {
    const raw = sessionStorage.getItem(FIRST_TOUCH_KEY);
    return raw ? (JSON.parse(raw) as FirstTouch) : null;
  } catch {
    return null;
  }
}

function writeFirstTouch(t: FirstTouch): void {
  try {
    sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(t));
  } catch {
    // storage blocked: the submission falls back to this page's values
  }
}

// Campaign parameters win over the referrer; an external referrer wins over
// "direct". Null means the visitor came from another page of this site, so this
// page is not the landing page.
function sourceOfThisPage(): string | null {
  const q = new URLSearchParams(location.search);
  const utm = ['utm_source', 'utm_medium', 'utm_campaign']
    .map((k) => (q.get(k) || '').trim())
    .filter(Boolean);
  if (utm.length) return utm.join(' / ').slice(0, 160);
  if (q.has('gclid')) return 'google / cpc';
  if (!document.referrer) return 'direct';
  try {
    const ref = new URL(document.referrer);
    if (ref.origin === location.origin) return null;
    return ref.hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

const thisPageSource = sourceOfThisPage();
const thisPage: FirstTouch | null =
  thisPageSource === null ? null : { landing: location.pathname, source: thisPageSource };

function persist(): void {
  if (thisPage && !readFirstTouch() && analyticsAllowed()) writeFirstTouch(thisPage);
}

persist();
// CookieYes loads inside GTM, after this script, and the visitor usually
// answers the banner on the landing page itself.
document.addEventListener('cookieyes_consent_update', persist);
document.addEventListener('cookieyes_banner_load', persist);

/** The first touch of this visit, for the /api/subscribe payload. */
export function attribution(): FirstTouch {
  return (analyticsAllowed() && readFirstTouch()) || thisPage || { landing: '', source: '' };
}
