export type ResearchDomainId =
  | 'ocr'
  | 'speech-recognition'
  | 'speech-synthesis'
  | 'predictive-memory'
  | 'agent-systems'
  | 'developer-tooling'
  | 'systems-engineering';

export type DisciplineId =
  | 'language-perception'
  | 'memory-learning'
  | 'agents-tooling'
  | 'systems-engineering';

export interface Discipline {
  id: DisciplineId;
  label: string;
  description: string;
}

export interface SiteConfig {
  /** Author or studio name displayed in colophon, bio, and metadata. */
  name: string;
  /** Concise typographic wordmark or initials displayed in the site header. */
  wordmark: string;
  /** Role or subtitle for metadata and About intro. */
  role: string;
  /** Optional location; leave empty string to omit. */
  location: string;
  /** Short biography used in previews and metadata. */
  shortBio: string;
  /** Contact email address (editable). */
  email: string;
  /** Primary social & repository links (leave empty string to omit). */
  links: {
    githubPrimary: string;
    githubSecondary?: string;
    telegram?: { handle: string; url: string };
    x?: { handle: string; url: string };
    linkedin?: string;
    resumeUrl?: string;
  };
  /** Optional production domain for canonical URLs (leave empty if unconfigured). */
  productionDomain: string;
  seo: {
    titleTemplate: string;
    defaultTitle: string;
    defaultDescription: string;
  };
  colophon: string;
}

export interface ProjectCaseStudy {
  editorialIntro: string;
  problemQuestion: string;
  motivationHypothesis: string;
  architectureDesign: string;
  implementationDetails: string;
  experimentalMethodology: string;
  resultsObservations: string;
  limitationsLessons: string;
  currentStatus: string;
  references: { label: string; url?: string; note?: string }[];
  codeExcerpt?: {
    caption: string;
    language: string;
    code: string;
  };
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  domains: ResearchDomainId[];
  disciplines: DisciplineId[];
  summary: string;
  featuredRank?: 1 | 2 | 3;
  repositoryUrl?: string;
  repositoryNote?: string;
  statusLabel: string;
  diagramType:
    | 'fintech-ocr'
    | 'ocr-foundry'
    | 'murmur'
    | 'pmm'
    | 'kanade'
    | 'khmer-asr'
    | 'khmer-tts'
    | 'ftc-struct'
    | 'quintet'
    | 'khmerocr-portal'
    | 'ai-portal'
    | 'eidavyr'
    | 'agyva'
    | 'khmer-decision-lab';
  tagline: string;
  highlights: { value: string; label: string; detail: string }[];
  technicalFocus: string[];
  caseStudy: ProjectCaseStudy;
}

export interface ResearchDomain {
  id: ResearchDomainId;
  label: string;
  shortLabel: string;
  primaryDiscipline: DisciplineId;
  description: string;
}

export interface ResearchEdge {
  from: ResearchDomainId;
  toProjectSlug: string;
  relation: string;
}

export interface ResearchChartRow {
  label: string;
  value: number;
  highlight?: boolean;
  /** Optional reported interval, in the same units as value. */
  interval?: [number, number];
}

export interface ResearchChartPanel {
  title: string;
  unit: string;
  /** Zero-based axis maximum; all plotted values must fit. */
  max: number;
  precision: number;
  rows: ResearchChartRow[];
  reference?: { value: number; label: string };
}

export interface ResearchChartBlock {
  type: 'chart';
  figureNumber: string;
  title: string;
  caption: string;
  panels: ResearchChartPanel[];
}

export interface ResearchFlowBlock {
  type: 'flow';
  figureNumber: string;
  title: string;
  caption: string;
  layout: 'sequence' | 'branch';
  steps: { label: string; detail: string }[];
}

/** A small, declarative MathML tree. Text leaves are escaped by React. */
export type MathTag =
  | 'mi' | 'mn' | 'mo' | 'mtext' | 'mrow' | 'mfrac'
  | 'msub' | 'msup' | 'munder' | 'munderover' | 'mover'
  | 'mspace' | 'mtable' | 'mtr' | 'mtd';

export type MathExpression = [MathTag, ...(MathExpression | string)[]];

export type NoteBlock =
  | ResearchChartBlock
  | ResearchFlowBlock
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; id: string; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'code'; language: string; caption?: string; code: string }
  | { type: 'math'; formula: string; expression: MathExpression; caption?: string }
  | { type: 'pullquote'; quote: string; attribution?: string }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: 'diagram';
      diagramKind: 'ocr-pipeline' | 'agent-handoff' | 'memory-recurrence' | 'script-complexity';
      figureNumber: string;
      caption: string;
    };

export interface FieldNote {
  slug: string;
  index: string;
  title: string;
  category: string;
  /** Optional supplied date; omit or use statusNote when unpublished draft */
  dateLabel?: string;
  statusNote: string;
  summary: string;
  /** Visitor-first overview and definitions, optional for archival data. */
  keyTakeaways?: string[];
  terms?: { term: string; definition: string }[];
  relatedProjectSlugs: string[];
  blocks: NoteBlock[];
  footnotes: { id: string; text: string; url?: string }[];
}

export interface ExperienceEntry {
  period: string;
  title: string;
  context: string;
  summary: string;
  isEditablePlaceholder?: boolean;
}

export interface AboutData {
  headline: string;
  intro: string;
  previewCopy: string;
  explorationAreas: {
    title: string;
    description: string;
  }[];
  backgroundIntro: string;
  experience: ExperienceEntry[];
  researchPrinciples: {
    label: string;
    items: string[];
  }[];
}
