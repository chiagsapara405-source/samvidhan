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
