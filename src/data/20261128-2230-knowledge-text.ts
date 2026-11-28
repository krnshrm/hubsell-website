// The knowledge articles as plain text, for programs that read them instead of a browser:
// /knowledge/index.json (every article, with its text) and /knowledge/<slug>.md.
// hubsell's MCP server reads index.json for its help tools, which is also how the in-app chat
// answers how-to questions. Article bodies are raw HTML; this turns them into Markdown-like text.
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_URL } from './seo';

type Article = CollectionEntry<'knowledge'>;

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rarr: '→', larr: '←',
  hellip: '…', ndash: '-', mdash: '-', middot: '·', times: '×', euro: '€', copy: '©',
};

const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] !== '#') return ENTITIES[code.toLowerCase()] ?? match;
    const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : match;
  });

// The drawings of the app (.kb-ui) are pictures made of nested divs. A reader of text gets
// the picture's description (its aria-label) and none of the mock-up's own words.
function dropDrawings(html: string): string {
  let out = '';
  let at = 0;
  const open = /<div\b[^>]*class="[^"]*\bkb-ui\b[^"]*"[^>]*>/g;
  for (let m = open.exec(html); m; m = open.exec(html)) {
    if (m.index < at) continue;
    out += html.slice(at, m.index);
    const label = m[0].match(/aria-label="([^"]*)"/);
    if (label) out += `<p>(Picture: ${label[1]})</p>`;
    let depth = 1;
    const tag = /<(\/?)div\b[^>]*>/g;
    tag.lastIndex = m.index + m[0].length;
    let end = html.length;
    for (let t = tag.exec(html); t; t = tag.exec(html)) {
      depth += t[1] ? -1 : 1;
      if (depth === 0) {
        end = t.index + t[0].length;
        break;
      }
    }
    at = end;
    open.lastIndex = end;
  }
  return out + html.slice(at);
}

export function htmlToText(html: string): string {
  let s = dropDrawings(html.replace(/<!--[\s\S]*?-->/g, ''));
  s = s.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/gi, '');
  // numbered steps keep their numbers
  s = s.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (_m, inner: string) => {
    let n = 0;
    return inner.replace(/<li\b[^>]*>/gi, () => `\n${++n}. `);
  });
  s = s
    .replace(/<h2\b[^>]*>/gi, '\n\n## ')
    .replace(/<h3\b[^>]*>/gi, '\n\n### ')
    .replace(/<h4\b[^>]*>/gi, '\n\n#### ')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href: string, text: string) => {
      const url = href.startsWith('/') ? SITE_URL + href : href;
      return /^https?:/.test(url) ? `${text} (${url})` : text;
    })
    .replace(/<\/(p|div|h[1-6]|li|ul|ol|figure|figcaption|table|tr|section|blockquote)>/gi, '\n\n')
    .replace(/<\/(td|th)>/gi, ' | ')
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, '**$2**')
    .replace(/<[^>]+>/g, '');
  return decode(s)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n(\d+\.|-)\s*\n+/g, '\n$1 ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

const day = (d?: Date) => (d ? d.toISOString().slice(0, 10) : null);

export const articleUrl = (a: Article) => `${SITE_URL}/knowledge/${a.id}/`;

/** One article as a text document: title, facts, the article, its questions and answers. */
export function articleMarkdown(a: Article): string {
  const d = a.data;
  const facts = [
    `Category: ${d.category}`,
    d.appliesTo && `Applies to: ${d.appliesTo}`,
    d.prerequisites && `Before you start: ${d.prerequisites}`,
    d.updated && `Last updated: ${day(d.updated)}`,
    `Page: ${articleUrl(a)}`,
  ].filter(Boolean);
  const faqs = d.faqs.length ? ['## Questions and answers', ...d.faqs.map((f) => `**${f.q}**\n${f.a}`)] : [];
  return [`# ${d.title}`, d.description, facts.join('\n'), htmlToText(a.body ?? ''), ...faqs].filter(Boolean).join('\n\n') + '\n';
}

export async function publishedArticles(): Promise<Article[]> {
  const all = await getCollection('knowledge', (a) => !a.data.draft);
  return all.sort((x, y) => x.data.category.localeCompare(y.data.category) || x.data.order - y.data.order || x.id.localeCompare(y.id));
}

/** What /knowledge/index.json holds. Readers rely on these names: add fields, don't rename them. */
export function articleIndex(articles: Article[]) {
  return {
    version: 1,
    site: SITE_URL,
    language: 'en',
    articles: articles.map((a) => ({
      slug: a.id,
      title: a.data.title,
      description: a.data.description ?? '',
      category: a.data.category,
      appliesTo: a.data.appliesTo ?? null,
      updated: day(a.data.updated),
      url: articleUrl(a),
      markdownUrl: `${SITE_URL}/knowledge/${a.id}.md`,
      text: articleMarkdown(a),
    })),
  };
}
