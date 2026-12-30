// Finds the copy of a feature page for a language. A language without its own file gets the
// English page, so a page can be built before its translations are in.
import type { Locale } from '../../i18n/ui';
import type { FeaturePage, FeatureSlug } from './types';
export type { FeaturePage, FeatureSlug } from './types';

const files = import.meta.glob<{ page: FeaturePage }>('./*.*.ts', { eager: true });

export const FEATURE_SLUGS: FeatureSlug[] = ['signals', 'ai-assistants', 'playbooks', 'linkedin-automation'];

export function hasFeaturePage(L: Locale, slug: FeatureSlug): boolean {
  return Boolean(files[`./${slug}.${L}.ts`]);
}

export function getFeaturePage(L: Locale, slug: FeatureSlug): FeaturePage {
  const f = files[`./${slug}.${L}.ts`] ?? files[`./${slug}.en.ts`];
  if (!f) throw new Error(`No feature page copy for ${slug}`);
  return f.page;
}
