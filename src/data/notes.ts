import { FieldNote } from '../types/portfolio';
import { recentNotes } from './recentNotes';

export const fieldNotes: FieldNote[] = [
  ...recentNotes,
  {
    slug: 'designing-efficient-khmer-ocr-architectures',
    index: 'N-01',
    title: 'Designing efficient Khmer OCR architectures',
    category: 'Language Technology / Vision',
    statusNote: 'Working Draft',
    summary:
      'Notes on why stacked Khmer diacritics, subscript consonants, and zero-space word boundaries challenge standard Latin-tuned OCR pipelines—and how CPU-first design shifts architectural priorities.',
    relatedProjectSlugs: ['fintech-ocr', 'ocr-foundry'],
    blocks: [
      {
        type: 'paragraph',
        text: 'Most off-the-shelf optical character recognition pipelines inherit geometric assumptions from Latin typography: roughly uniform character height, clear inter-word whitespace, and modest ascender/descender bounds. When applied directly to Khmer documents—especially bilingual pages mixing Khmer and English—those assumptions fail silently before recognition even begins.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'geometry-of-stacked-clusters',
        text: 'The geometry of stacked clusters',
      },
      {
        type: 'paragraph',
        text: 'A single Khmer orthographic cluster can stack a base consonant, a subscript coeng consonant below the baseline, and vowel or diacritic marks above the headline. Tight horizontal text-line detectors calibrated on English ascenders frequently clip upper vowel signs or chop subscript consonants into orphaned fragments.',
      },
      {
        type: 'diagram',
        diagramKind: 'ocr-pipeline',
        figureNumber: 'FIG. N1.1',
        caption:
          'Conceptual illustration: vertical envelope differences between Latin line crops and Khmer stacked-cluster envelopes.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'cpu-first-constraints',
        text: 'Designing for CPU-first inference',
      },
      {
        type: 'paragraph',
        text: 'In practical document workflows, OCR rarely runs on dedicated datacenter GPUs. Designing around CPU inference forces discipline across three boundaries:',
      },
      {
        type: 'list',
        items: [
          'Keep page-level detection lightweight by separating coarse layout analysis from fine line refinement.',
          'Preserve crisp vertical resolution in cropped text lines so stacked glyphs remain separable without inflating sequence length.',
          'Treat reading-order reconstruction as an explicit geometric graph problem rather than relying on post-hoc LLM cleanup.',
        ],
      },
      {
        type: 'table',
        caption: 'Conceptual comparison of design trade-offs observed while structuring FinTech OCR.',
        headers: ['Pipeline Stage', 'Naive Latin Default', 'Khmer-Aware Adjustment'],
        rows: [
          ['Line Padding', 'Symmetric tight box', 'Asymmetric vertical margin for subscripts & top vowels'],
          ['Aspect Normalization', 'Fixed small height (e.g. 32px)', 'Taller normalized line band preserving vertical stack'],
          ['Post-Processing', 'Whitespace word splitting', 'Cluster-consistent decoding before layout grouping'],
        ],
      },
      {
        type: 'pullquote',
        quote:
          'When a recognition model fails on Khmer text, the bug is often in the bounding box rather than the classifier.',
      },
    ],
    footnotes: [
      {
        id: '1',
        text: 'Connected implementation experiments are explored in FinTech OCR (github.com/LazyGreed/fintech-ocr) and OCR Foundry (github.com/0x1d1e/ocr-foundry).',
      },
      {
        id: '2',
        text: 'This note is a living working draft; quantitative benchmarks are intentionally omitted until standardized evaluation splits are finalized.',
      },
    ],
  },
  {
    slug: 'investigating-bounded-communication-between-ai-agents',
    index: 'N-02',
    title: 'Investigating bounded communication between AI agents',
    category: 'Agent Systems',
    statusNote: 'Working Draft',
    summary:
      'Exploring what happens when diagnostic and repair agents are isolated behind strict message budgets instead of sharing a sprawling conversation history.',
    relatedProjectSlugs: ['murmur', 'quintet'],
    blocks: [
      {
        type: 'paragraph',
        text: 'Multi-agent software systems often resemble a crowded room where every participant reads the full transcript of everyone else’s false starts. As the shared context grows, agents inherit stale assumptions and spend more capacity reconciling prose than verifying code invariants.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'isolation-as-clarity',
        text: 'Isolation as an interface constraint',
      },
      {
        type: 'paragraph',
        text: 'In Murmur, the central hypothesis is straightforward: separating the agent that diagnoses a failure from the agent that writes the patch—and forcing their communication through a narrow, structured boundary—makes reasoning inspectable.',
      },
      {
        type: 'diagram',
        diagramKind: 'agent-handoff',
        figureNumber: 'FIG. N2.1',
        caption:
          'Conceptual topology: separating observation-heavy debugging from patch-focused repair across a bounded channel.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'what-belongs-in-a-handoff',
        text: 'What belongs in a bounded handoff',
      },
      {
        type: 'code',
        language: 'typescript',
        caption: 'Minimal structural contract separating fault diagnosis from code modification.',
        code: `type FaultHandoff = {
  failingTest: string;
  observedError: string;
  suspectedSpan: { file: string; startLine: number; endLine: number };
  rootCauseHypothesis: string;
  forbiddenRegressions: string[];
};`,
      },
      {
        type: 'paragraph',
        text: 'When the Fixer receives only this compact specification alongside the relevant file slice, two useful things happen: first, the Fixer cannot be distracted by unrelated stack-trace exploration; second, if the resulting patch fails verification, a human engineer can immediately tell whether the Debugger’s hypothesis was wrong or the Fixer’s implementation missed an edge case.',
      },
    ],
    footnotes: [
      {
        id: '1',
        text: "Related work: Murmur's bounded-handoff research and Quintet (https://github.com/LazyGreed/quintet).",
      },
    ],
  },
  {
    slug: 'experiments-in-predictive-memory',
    index: 'N-03',
    title: 'Experiments in predictive memory',
    category: 'Machine Learning / Memory',
    statusNote: 'Working Draft',
    summary:
      'Notes on recurrent state persistence, prediction-error gating, and learning compact sequential representations without retaining raw token histories.',
    relatedProjectSlugs: ['pmm'],
    blocks: [
      {
        type: 'paragraph',
        text: 'Sequence models that attend over every past token solve memory by refusing to forget. While effective for moderate windows, brute-force recall obscures a deeper question: how does a compact recurrent state decide which parts of a stream deserve long-term persistence?',
      },
      {
        type: 'heading',
        level: 2,
        id: 'surprise-driven-updates',
        text: 'Prediction error as a write signal',
      },
      {
        type: 'paragraph',
        text: 'If a system continuously predicts its next observation from its current hidden state, the discrepancy between expectation and reality acts as a natural filter. Familiar, redundant transitions produce low residual error and barely disturb memory; unexpected shifts signal that internal state must adapt.',
      },
      {
        type: 'math',
        formula: 'e_t = x_t - f_pred(h_{t-1})    |    g_t = sigma(W_g [x_t ; e_t ; h_{t-1}])',
        caption:
          'Conceptual formulation: gating recurrent state updates using incoming input and prediction residual.',
      },
      {
        type: 'diagram',
        diagramKind: 'memory-recurrence',
        figureNumber: 'FIG. N3.1',
        caption:
          'Conceptual recurrent loop: state prediction feeds back into residual computation before updating persistent memory.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'open-questions',
        text: 'Open questions under investigation',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'How to prevent rare high-noise spikes from overwriting long-horizon contextual slots.',
          'Whether partitioned memory banks with distinct decay rates stabilize multi-timescale retention.',
          'How to evaluate structural memory retention cleanly on synthetic diagnostic tasks before scaling.',
        ],
      },
    ],
    footnotes: [
      {
        id: '1',
        text: 'Exploratory code and notes are developed alongside PMM (github.com/0x1d1e/pmm).',
      },
    ],
  },
  {
    slug: 'language-technologies-for-underrepresented-scripts',
    index: 'N-04',
    title: 'Building language technologies for underrepresented languages',
    category: 'Language Technology',
    statusNote: 'Working Draft',
    summary:
      'Reflections across OCR, ASR, and TTS on why underrepresented scripts require rethinking tokenization, normalization, and bilingual code-switching from first principles.',
    relatedProjectSlugs: ['fintech-ocr', 'khmer-asr', 'khmer-tts'],
    blocks: [
      {
        type: 'paragraph',
        text: 'Working across Khmer OCR, automatic speech recognition, and speech synthesis reveals a recurring pattern: failures in low-resource language tools are rarely solved by scaling model parameters alone. Much of the friction sits in linguistic representations, script normalization, and real-world bilingual mixing.',
      },
      {
        type: 'heading',
        level: 2,
        id: 'shared-structural-bottlenecks',
        text: 'Shared structural bottlenecks',
      },
      {
        type: 'diagram',
        diagramKind: 'script-complexity',
        figureNumber: 'FIG. N4.1',
        caption:
          'Conceptual map of shared normalization challenges across visual text (OCR), spoken audio (ASR), and generated speech (TTS).',
      },
      {
        type: 'list',
        items: [
          'Zero-space orthography: Word segmentation affects both TTS phrasing and ASR language-model scoring.',
          'Unicode ordering ambiguities: Visually identical Khmer clusters can have differing underlying codepoint sequences unless normalized canonically.',
          'Natural code-switching: Everyday technical speech and printed documents weave English terms directly inside Khmer sentences.',
        ],
      },
      {
        type: 'pullquote',
        quote:
          'Good language tooling respects how people actually read, write, and speak—including the seams where two languages meet.',
      },
    ],
    footnotes: [
      {
        id: '1',
        text: 'Informed by ongoing work across FinTech OCR, Khmer ASR, and Khmer TTS.',
      },
    ],
  },
];
