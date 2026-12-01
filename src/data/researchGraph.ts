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
  'ocr:fintech-ocr': 'Primary domain: v1-v6 CTC backbones, ONNX DB detection, and RT-DETR/SLANet layout',
  'systems-engineering:fintech-ocr': 'ONNX runtime gateway, Clean Architecture boundaries, and PyO3 Rust acceleration',
  'ocr:ocr-foundry': 'Primary domain: Khmer/English RAQM line synthesis, 28 augmentations, and real_doc_v1 eval',
  'developer-tooling:ocr-foundry': 'PyPI v0.2.1 CLI, JSONL SHA-256 provenance, and stdlib-only offline benchmark harness',
  'agent-systems:murmur': 'Primary domain: 2,048-byte fail-closed handoff experiments and closed null studies',
  'developer-tooling:murmur': 'Pi stdin isolation and networkless bubblewrap sandbox harness',
  'predictive-memory:pmm': 'Primary domain: Remli-KM selective SSM + 128x64-d episodic ring on Khmer Wikipedia',
  'agent-systems:albert': 'Primary domain: non-coding coordinator and four native subagent roles',
  'developer-tooling:albert': 'Pi and Claude Code ./install.sh profiles with two-round recovery caps',
  'systems-engineering:kanade': 'Primary domain: Rust Wayland layer-shell, Vulkan/WGSL runtime, and PAM lock',
  'developer-tooling:kanade': 'kanade <verb|activity|ui|doctor> IPC CLI for niri and Umbriel sessions',
  'ocr:ftc-struct': 'Geometry-first layout, table and order experiments with explicit controls',
  'systems-engineering:ftc-struct': 'Matched CPU timing and ONNX export parity; research only',
  'agent-systems:quintet': 'Native subagents and evidence-led workflow contracts',
  'ocr:khmerocr-portal': 'Human review, correction and document export',
  'predictive-memory:eidavyr': 'Composable weight programs and matched controls',
  'predictive-memory:khmer-decision-lab': 'Compact candidate scoring, calibration and transfer',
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
