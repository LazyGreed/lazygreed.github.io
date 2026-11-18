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
      'Recurrent architectures and predictive memory mechanisms for compact sequential state retention.',
  },
  {
    id: 'agents-tooling',
    label: 'Agents & Tooling',
    description:
      'Bounded multi-agent communication protocols, workflow orchestration, and engineering harnesses.',
  },
  {
    id: 'systems-engineering',
    label: 'Systems Engineering',
    description:
      'CPU-first inference runtimes, edge deployment constraints, and lightweight Linux desktop utilities.',
  },
];

export const researchDomains: ResearchDomain[] = [
  {
    id: 'ocr',
    label: 'Optical Character Recognition',
    shortLabel: 'OCR & Layout',
    primaryDiscipline: 'language-perception',
    description:
      'Bilingual document segmentation, stacked script line recognition, reading order reconstruction, and OCR dataset tooling.',
  },
  {
    id: 'speech-recognition',
    label: 'Speech Recognition',
    shortLabel: 'Speech Recognition',
    primaryDiscipline: 'language-perception',
    description:
      'Khmer-first acoustic and language modeling with attention to natural code-switching and compact deployment.',
  },
  {
    id: 'speech-synthesis',
    label: 'Speech Synthesis',
    shortLabel: 'Speech Synthesis',
    primaryDiscipline: 'language-perception',
    description:
      'Efficient voice generation, prosody modeling, and multilingual pronunciation handling for Khmer and mixed utterances.',
  },
  {
    id: 'predictive-memory',
    label: 'Predictive Memory',
    shortLabel: 'Predictive Memory',
    primaryDiscipline: 'memory-learning',
    description:
      'Recurrent architectures and state persistence mechanisms that learn compressed representations from sequential data.',
  },
  {
    id: 'agent-systems',
    label: 'Agent Systems',
    shortLabel: 'Agent Systems',
    primaryDiscipline: 'agents-tooling',
    description:
      'Bounded inter-agent communication protocols, role isolation, and deterministic workflow orchestration.',
  },
  {
    id: 'developer-tooling',
    label: 'Developer Tooling',
    shortLabel: 'Developer Tooling',
    primaryDiscipline: 'agents-tooling',
    description:
      'Practical engineering harnesses for OCR datasets, debugging handoffs, workflow verification, and local utilities.',
  },
  {
    id: 'systems-engineering',
    label: 'Systems Engineering',
    shortLabel: 'Systems Engineering',
    primaryDiscipline: 'systems-engineering',
    description:
      'Low-overhead Linux desktop utilities, system integration, and CPU-first runtime optimization.',
  },
];

const DOMAIN_PROJECT_RELATION_NOTES: Record<string, string> = {
  'ocr:fintech-ocr': 'Primary domain — Khmer–English recognition & layout order',
  'systems-engineering:fintech-ocr': 'CPU-first inference & lightweight runtime constraints',
  'ocr:ocr-foundry': 'Primary domain — OCR dataset & pipeline prototyping',
  'developer-tooling:ocr-foundry': 'Reproducible dataset validation & error inspection tools',
  'agent-systems:murmur': 'Primary domain — isolated debugger & fixer protocols',
  'developer-tooling:murmur': 'Automated test-to-patch verification loop',
  'predictive-memory:pmm': 'Primary domain — recurrent state & sequential prediction',
  'agent-systems:albert': 'Primary domain — agent workflow orchestration',
  'developer-tooling:albert': 'Engineering practices & repeatable agent harnesses',
  'systems-engineering:kanade': 'Primary domain — Linux desktop & system integration',
  'developer-tooling:kanade': 'Ergonomic local workflow utility',
  'speech-recognition:khmer-asr': 'Primary domain — Khmer-first ASR & code-switching',
  'systems-engineering:khmer-asr': 'Efficient edge & local deployment focus',
  'speech-synthesis:khmer-tts': 'Primary domain — Khmer TTS & multilingual handling',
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
