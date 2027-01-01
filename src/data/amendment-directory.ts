import type { ConstitutionalAmendment } from '@/types/constitution';

function normalize(value: string) {
  return value.toLocaleLowerCase().trim().replace(/\s+/g, ' ');
}

function compact(value: string) {
  return normalize(value).replace(/[^a-z0-9]+/g, '');
}

/**
 * Parse a query that names an amendment by number.
 * Accepts `42`, `42nd`, `amendment 42`, `42nd amendment` and
 * `42nd amendment act`. Returns the amendment number (1-106), or undefined
 * when the query is a year or keyword search.
 */
export function parseAmendmentNumberQuery(query: string) {
  const normalized = normalize(query);
  if (!normalized) return undefined;

  const withoutWords = normalized
    .replace(/^the\s+/, '')
    .replace(/^constitution\s+/, '')
    .replace(/^amendment\s+/, '')
    .replace(/^act\s+/, '')
    .replace(/\s+amendment\s+act$/, '')
    .replace(/\s+amendment$/, '')
    .replace(/\s+act$/, '')
    .trim();
  if (!withoutWords) return undefined;

  const numeric = withoutWords.match(/^(\d{1,3})(?:st|nd|rd|th)?$/);
  if (!numeric) return undefined;
  const value = Number(numeric[1]);
  return value >= 1 && value <= 106 ? value : undefined;
}

/** Parse a four-digit year from 1950 onwards. */
export function parseAmendmentYearQuery(query: string) {
  const normalized = normalize(query).replace(/^in\s+/, '');
  if (!/^(?:19|20)\d{2}$/.test(normalized)) return undefined;
  const value = Number(normalized);
  return value >= 1950 && value <= 2100 ? value : undefined;
}

/**
 * Filter the amendment directory by amendment number, by year, or by title,
 * keyword, affected provision or summary text. Number and year searches match
 * exactly, never by substring. Results keep the directory order (newest first).
 */
export function filterAmendments(amendments: ConstitutionalAmendment[], query: string) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return amendments;

  const numberQuery = parseAmendmentNumberQuery(normalizedQuery);
  if (numberQuery !== undefined) {
    return amendments.filter((amendment) => amendment.number === numberQuery);
  }

  const yearQuery = parseAmendmentYearQuery(normalizedQuery);
  if (yearQuery !== undefined) {
    return amendments.filter((amendment) => amendment.year === yearQuery);
  }

  // A plain number that is neither an amendment number nor a year must not
  // fall through to a misleading text match.
  if (/^\d+$/.test(normalizedQuery)) return [];

  const compactQuery = compact(normalizedQuery);
  return amendments.filter((amendment) => {
    const fields = [
      amendment.title,
      amendment.summary,
      amendment.details,
      ...amendment.keyChanges,
      ...amendment.affectedProvisions,
    ];
    return fields.some(
      (field) =>
        normalize(field).includes(normalizedQuery) ||
        (compactQuery.length > 0 && compact(field).includes(compactQuery)),
    );
  });
}
