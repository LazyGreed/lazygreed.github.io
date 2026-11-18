import { useState } from 'react';
import { TechnicalFigure } from '../TechnicalFigure';

interface ComponentNode {
  id: string;
  label: string;
  role: string;
  detail: string;
}

const ARCHITECTURE_NODES: Record<
  'ocr-foundry' | 'albert' | 'kanade' | 'khmer-asr' | 'khmer-tts',
  ComponentNode[]
> = {
  'ocr-foundry': [
    {
      id: 'synth',
      label: '01 · Synthetic Cluster & Line Rendering',
      role: 'Dataset Curation',
      detail:
        'Generates controlled Khmer, numeral, and bilingual text-line crops with canonical Unicode ordering.',
    },
    {
      id: 'validate',
      label: '02 · Crop & Ground-Truth Verification',
      role: 'Data Integrity',
      detail:
        'Audits bounding-box padding, font clipping, and label consistency before recognizer experiments run.',
    },
    {
      id: 'inspect',
      label: '03 · Stage-by-Stage Error Inspection',
      role: 'Diagnostics',
      detail:
        'Compares predicted character sequences against ground-truth slices to isolate detector vs. recognizer faults.',
    },
  ],
  albert: [
    {
      id: 'intake',
      label: '01 · Task Intake & Context Scope',
      role: 'Orchestration Entry',
      detail: 'Defines explicit inputs, repository boundaries, and expected artifacts before an agent runs.',
    },
    {
      id: 'dispatch',
      label: '02 · Typed Tool Dispatch',
      role: 'Execution Layer',
      detail: 'Restricts tool calls to typed interfaces so intermediate steps stay inspectable and testable.',
    },
    {
      id: 'verify',
      label: '03 · Verification & Retry Gate',
      role: 'Engineering Guardrail',
      detail: 'Evaluates deterministic checks before accepting workflow transitions or emitting final output.',
    },
  ],
  kanade: [
    {
      id: 'shell',
      label: '01 · Desktop Surface',
      role: 'User Interaction',
      detail: 'Minimal keyboard-first interface designed to appear quickly without heavy runtime overhead.',
    },
    {
      id: 'ipc',
      label: '02 · System IPC Bridge',
      role: 'OS Integration',
      detail: 'Communicates with Linux desktop session services and window management conventions cleanly.',
    },
    {
      id: 'daemon',
      label: '03 · Low-Footprint Runtime',
      role: 'Process Lifecycle',
      detail: 'Minimizes idle memory and CPU wakeups when running in the background.',
    },
  ],
  'khmer-asr': [
    {
      id: 'acoustic',
      label: '01 · Acoustic Front-End',
      role: 'Signal Processing',
      detail: 'Extracts compact spectral features suited for lightweight local or edge inference.',
    },
    {
      id: 'encoder',
      label: '02 · Bilingual Sequence Encoder',
      role: 'Acoustic Modeling',
      detail: 'Captures Khmer phonological cues alongside mid-utterance English vocabulary shifts.',
    },
    {
      id: 'decoder',
      label: '03 · Script-Consistent Decoder',
      role: 'Unicode Orthography',
      detail: 'Produces normalized Khmer clusters and Latin words without breaking on code-switching.',
    },
  ],
  'khmer-tts': [
    {
      id: 'norm',
      label: '01 · Text & Script Normalization',
      role: 'Linguistic Front-End',
      detail: 'Segments zero-space Khmer words, expands numerals, and tags embedded foreign tokens.',
    },
    {
      id: 'g2p',
      label: '02 · Multilingual Phoneme Alignment',
      role: 'Pronunciation & Prosody',
      detail: 'Maps Khmer consonant registers and English terms onto a coherent duration/prosody space.',
    },
    {
      id: 'vocoder',
      label: '03 · Efficient Waveform Synthesis',
      role: 'Voice Generation',
      detail: 'Generates intelligible audio with restrained compute requirements.',
    },
  ],
};

interface ProjectArchitectureDiagramProps {
  kind: 'ocr-foundry' | 'albert' | 'kanade' | 'khmer-asr' | 'khmer-tts';
  projectTitle: string;
}

export function ProjectArchitectureDiagram({
  kind,
  projectTitle,
}: ProjectArchitectureDiagramProps) {
  const nodes = ARCHITECTURE_NODES[kind];
  const [selectedId, setSelectedId] = useState(nodes[0].id);
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <TechnicalFigure
      figureNumber="FIG. ARCH"
      kindLabel="Conceptual System Architecture"
      caption={`Interactive module breakdown for ${projectTitle}. Select a stage to inspect its role and design boundary.`}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {nodes.map((node) => {
          const active = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={active}
              className={`border p-4 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                  : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
              }`}
            >
              <span
                className={`block font-mono text-[10px] uppercase tracking-[0.08em] ${
                  active ? 'text-[#F7F7F2]/80' : 'text-[#737775]'
                }`}
              >
                {node.role}
              </span>
              <span className="mt-1.5 block font-sans text-sm font-semibold">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 border border-[#DCDDD5] bg-[#EFEFE8]/50 p-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#485BFF]">
          Module Boundary · {selected.role}
        </span>
        <p className="mt-2 text-sm leading-[1.6] text-[#17191B]">
          {selected.detail}
        </p>
      </div>
    </TechnicalFigure>
  );
}
