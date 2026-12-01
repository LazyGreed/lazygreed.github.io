import {
  Discipline,
  Project,
  ResearchDomain,
  ResearchEdge,
} from '../types/portfolio';
import { projects } from './projects';

export const researchDisciplines: Discipline[] = [
  {
    id: 'language-perception',
    label: 'Language & Perception',
    description:
      'Visual document understanding, speech recognition, and voice synthesis centered on Khmer and multilingual text.',
  },
  {
    id: 'memory-learning',
    label: 'Memory & Learning',
    description:
      'How small models learn, retain earlier information and use it in later decisions.',
  },
  {
    id: 'agents-tooling',
    label: 'Agents & Tooling',
    description:
      "How AI agents cooperate, exchange useful evidence and verify each other's work.",
  },
  {
    id: 'systems-engineering',
    label: 'Systems Engineering',
    description:
      'Efficient computing on ordinary hardware and native desktop or application systems.',
  },
];

export const researchDomains: ResearchDomain[] = [
  {
    id: 'ocr',
    label: 'Optical Character Recognition',
    shortLabel: 'OCR & Layout',
    primaryDiscipline: 'language-perception',
    description:
      'Turning Khmer–English page images into readable text, reconstructing structure and building training data.',
  },
  {
    id: 'speech-recognition',
    label: 'Speech Recognition',
    shortLabel: 'Speech Recognition',
    primaryDiscipline: 'language-perception',
    description:
      'Turning spoken Khmer and mixed-language audio into text, with efficient deployment as a research goal.',
  },
  {
    id: 'speech-synthesis',
    label: 'Speech Synthesis',
    shortLabel: 'Speech Synthesis',
    primaryDiscipline: 'language-perception',
    description:
      'Generating understandable Khmer speech, including pronunciation, timing and mixed-language inputs.',
  },
  {
    id: 'predictive-memory',
    label: 'Predictive Memory',
    shortLabel: 'Predictive Memory',
    primaryDiscipline: 'memory-learning',
    description:
      'Small models that carry information forward rather than rereading a growing text history.',
  },
  {
    id: 'agent-systems',
    label: 'Agent Systems',
    shortLabel: 'Agent Systems',
    primaryDiscipline: 'agents-tooling',
    description:
      'Organizing AI agents, testing their communication and independently checking software changes.',
  },
  {
    id: 'developer-tooling',
    label: 'Developer Tooling',
    shortLabel: 'Developer Tooling',
    primaryDiscipline: 'agents-tooling',
    description:
      'Tools for reliable datasets, software testing and manageable local AI workflows.',
  },
  {
    id: 'systems-engineering',
    label: 'Systems Engineering',
    shortLabel: 'Systems Engineering',
    primaryDiscipline: 'systems-engineering',
    description:
      'Native interfaces, reliable applications and efficient model execution on ordinary CPUs.',
  },
];

const DOMAIN_PROJECT_RELATION_NOTES: Record<string, string> = {
  "ocr:fintech-ocr": "Reads Khmer and English text and reconstructs page structure.",
  "systems-engineering:fintech-ocr": "Runs exported models through a shared deployment interface.",
  "ocr:ocr-foundry": "Generates labeled text images and keeps evaluation independent.",
  "developer-tooling:ocr-foundry": "Provides reproducible generation and benchmark tools.",
  "agent-systems:murmur": "Tests whether short diagnostic messages improve AI bug repair.",
  "developer-tooling:murmur": "Isolates patches and grades them with hidden tests.",
  "predictive-memory:pmm": "Compares small language models and memory; now investigates verified code edits.",
  "systems-engineering:kanade": "Builds a native adaptive Linux desktop interface.",
  "developer-tooling:kanade": "Offers local desktop automation.",
  "ocr:ftc-struct": "Evaluates page-layout, table and reading-order mechanisms separately.",
  "systems-engineering:ftc-struct": "Measures layout latency and export agreement.",
  "agent-systems:quintet": "Coordinates specialized coding agents with independent review.",
  "developer-tooling:quintet": "Provides installation and selectable workflows.",
  "ocr:khmerocr-portal": "Makes recognized documents reviewable, correctable and exportable.",
  "systems-engineering:khmerocr-portal": "Separates browser workflows from model execution.",
  "systems-engineering:ai-portal": "Organizes institutional AI services and application management.",
  "developer-tooling:ai-portal": "Provides a maintainable content interface.",
  "predictive-memory:eidavyr": "Tests composable model changes against exact and statistical controls.",
  "predictive-memory:khmer-decision-lab": "Investigates compact text scoring, confidence and transfer.",
  "speech-recognition:khmer-asr": "Builds a Khmer-first speech-to-text research pipeline.",
  "systems-engineering:khmer-asr": "Tests export, quantization and CPU runtime feasibility.",
  "speech-synthesis:khmer-tts": "Investigates how to generate intelligible Khmer speech.",
  "developer-tooling:agyva": "Makes local AI configuration and usage inspectable.",
  "systems-engineering:agyva": "Protects local credentials and supports recovery."
};

/**
 * Derive graph edges directly from the explicit project-to-domain model in projects.ts.
 */
export function buildResearchEdges(allProjects: Project[]): ResearchEdge[] {
  const edges: ResearchEdge[] = [];
  for (const project of allProjects) {
    for (const domainId of project.domains) {
      const key = `${domainId}:${project.slug}`;
      edges.push({
        from: domainId,
        toProjectSlug: project.slug,
        relation:
          DOMAIN_PROJECT_RELATION_NOTES[key] ??
          `${project.category} — connected research domain`,
      });
    }
  }
  return edges;
}

export const researchEdges: ResearchEdge[] = buildResearchEdges(projects);
