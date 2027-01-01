import type { Article, ConstitutionPart } from '@/types/constitution';

export type ArticleDirectoryEntry = {
  article: Article;
  part: ConstitutionPart;
};

export type ArticleDirectoryOptions = {
  partId?: string;
};

function normalize(value: string) {
  return value.toLocaleLowerCase().trim().replace(/\s+/g, ' ');
}

function compactTitle(value: string) {
  return normalize(value).replace(/[^a-z0-9]+/g, '');
}

/**
 * Canonical comparison key for an Article number. Spaces, dots and hyphens are
 * ignored, so `371-I` and `371I` share one key. Suffixes stay distinct:
 * `21`, `21A` and `21B` have different keys.
 */
export function articleNumberKey(value: string) {
  return value.toUpperCase().replace(/[^A-Z0-9]+/g, '');
}

/**
 * Parse a query that is an Article number. Returns the canonical key, or
 * undefined when the query must be treated as a title search.
 */
export function parseArticleNumberQuery(query: string) {
  const withoutPrefix = query
    .trim()
    .replace(/^(?:article|art\.?)\s*/i, '')
    .trim();
  // Accept only a number with an optional suffix, such as `21`, `21A`, `243AA`,
  // `243-I` or `371 I`. Anything with extra words is a title search.
  if (!/^\d+[A-Za-z]*(?:\s*-?\s*[A-Za-z])?$/.test(withoutPrefix)) return undefined;
  return articleNumberKey(withoutPrefix);
}

/**
 * Filter the Article directory by Part, by Article number, or by title.
 * A number query matches Article numbers exactly (never as a substring).
 * The result keeps the catalog order of the Constitution.
 */
export function filterArticles(
  parts: ConstitutionPart[],
  query: string,
  options: ArticleDirectoryOptions = {},
): ArticleDirectoryEntry[] {
  const normalizedQuery = normalize(query);
  const numberQuery = normalizedQuery ? parseArticleNumberQuery(normalizedQuery) : undefined;
  const compactQuery = compactTitle(normalizedQuery);
  const entries: ArticleDirectoryEntry[] = [];

  for (const part of parts) {
    if (options.partId && part.id !== options.partId) continue;
    for (const article of part.articles) {
      if (normalizedQuery) {
        const matchesNumber =
          numberQuery !== undefined && articleNumberKey(article.number) === numberQuery;
        const matchesTitle =
          numberQuery === undefined &&
          (normalize(article.title).includes(normalizedQuery) ||
            (compactQuery.length > 0 && compactTitle(article.title).includes(compactQuery)));
        if (!matchesNumber && !matchesTitle) continue;
      }
      entries.push({ article, part });
    }
  }

  return entries;
}
