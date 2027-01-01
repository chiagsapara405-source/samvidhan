import type { ConstitutionSchedule } from '@/types/constitution';

export const scheduleOrdinals = [
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
] as const;

function normalize(value: string) {
  return value.toLocaleLowerCase().trim().replace(/\s+/g, ' ');
}

function compact(value: string) {
  return normalize(value).replace(/[^a-z0-9]+/g, '');
}

/**
 * Parse a query that names a Schedule by number or ordinal.
 * Accepts `5`, `05`, `5th`, `fifth`, `schedule 5`, `fifth schedule`.
 * Returns the Schedule number (1-12), or undefined for a title search.
 */
export function parseScheduleNumberQuery(query: string) {
  const normalized = normalize(query);
  if (!normalized) return undefined;
  const withoutWord = normalized
    .replace(/^schedule\s+/, '')
    .replace(/\s+schedule$/, '')
    .trim();
  if (!withoutWord) return undefined;

  const numeric = withoutWord.match(/^(\d{1,2})(?:st|nd|rd|th)?$/);
  if (numeric) {
    const value = Number(numeric[1]);
    return value >= 1 && value <= scheduleOrdinals.length ? value : undefined;
  }

  const ordinalIndex = scheduleOrdinals.indexOf(withoutWord as (typeof scheduleOrdinals)[number]);
  return ordinalIndex >= 0 ? ordinalIndex + 1 : undefined;
}

/**
 * Filter the Schedule directory by Schedule number or ordinal, or by title,
 * description and subject keywords. Results keep constitutional order.
 */
export function filterSchedules(schedules: ConstitutionSchedule[], query: string) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return schedules;

  const numberQuery = parseScheduleNumberQuery(normalizedQuery);
  if (numberQuery !== undefined) {
    return schedules.filter((schedule) => schedule.number === numberQuery);
  }

  const compactQuery = compact(normalizedQuery);
  return schedules.filter((schedule) => {
    const fields = [
      schedule.name,
      schedule.title,
      schedule.description,
      schedule.articleReference,
      ...schedule.subjects,
    ];
    return fields.some(
      (field) =>
        normalize(field).includes(normalizedQuery) ||
        (compactQuery.length > 0 && compact(field).includes(compactQuery)),
    );
  });
}
