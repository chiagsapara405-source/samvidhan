export interface Article {
  id: string;
  number: string;
  title: string;
  partId: string;
  paragraphs: ArticleParagraph[];
  editorialNotes?: string[];
  editionNotes?: string[];
  status: 'active' | 'repealed' | 'omitted';
  textVerification?: 'verified' | 'partial' | 'unavailable';
  sourceId?: string;
  order: number;
}

export interface ArticleParagraph {
  label?: string;
  text: string;
  indent?: number;
  kind?: 'proviso' | 'explanation';
}

export type ScheduleBlockKind = 'heading' | 'paragraph' | 'subparagraph' | 'entry' | 'quote';

export interface ScheduleBlock {
  kind: ScheduleBlockKind;
  text: string;
  indent?: number;
}

export interface ConstitutionSchedule {
  id: string;
  number: number;
  name: string;
  title: string;
  description: string;
  articleReference: string;
  subjects: string[];
  sourceId: string;
  printedPages: string;
  textStatus: 'verified' | 'partial' | 'unavailable';
}

export type AmendmentVerification = 'verified' | 'partial' | 'unverified';

export interface AmendmentCommencementStage {
  date: string;
  provisions: string;
}

export interface ConstitutionalAmendment {
  id: string;
  number: number;
  title: string;
  year: number;
  summary: string;
  details: string;
  keyChanges: string[];
  affectedProvisions: string[];
  /**
   * Evidence level for the dates shown.
   * - `verified`: every date shown is supported by an accessible official Act or Gazette notification.
   * - `partial`: some dates are verified and others are not verified in this edition.
   * - `unverified`: no date shown is supported by an accessible official Act or Gazette notification.
   */
  verification: AmendmentVerification;
  assentDate?: string;
  /** True when `assentDate` comes from the public record only and was not checked against an official copy. */
  assentDateUnverified?: boolean;
  commencementDate?: string;
  /** True when `commencementDate` comes from the public record only and was not checked against an official copy. */
  commencementDateUnverified?: boolean;
  /** Verified commencement dates for Acts brought into force in stages. */
  commencementStages?: AmendmentCommencementStage[];
  commencementNote?: string;
  source: string;
}

export interface ConstitutionPart {
  id: string;
  number: string;
  title: string;
  articleRange: string;
  description?: string;
  articles: Article[];
  status?: 'active' | 'repealed';
  sourceId?: string;
}
