import { useState } from 'react';
import { TechnicalFigure } from '../TechnicalFigure';
import { projectFlows } from '../../data/projectFlows';

interface ComponentNode {
  id: string;
  label: string;
  role: string;
  detail: string;
}

const ARCHITECTURE_NODES: Record<
  'ocr-foundry' | 'albert' | 'kanade' | 'khmer-asr' | 'khmer-tts' | keyof typeof projectFlows,
  ComponentNode[]
> = {
  ...projectFlows,
  'ocr-foundry': [
    {
      id: 'synth',
      label: '01 · khocr_gen Rendering & Rust Core',
      role: 'Synthesis & Layout',
      detail:
        'Renders mixed Khmer/English spans and Pillow RAQM multilingual lines (--cluster-font-fallback), 28 augmentations with ISO 15924 script weights (Khmr 0.75, Latn 0.90), optional khocr-gen-core acceleration, and ocr-foundry layout warps.',
    },
    {
      id: 'validate',
      label: '02 · Provenance & 12px Ink Guard',
      role: 'Data Integrity',
      detail:
        'Enforces khmernormalizer plus NFC logical labels, measures glyph-ink height (12px guard), uses deterministic --seed N Python paths, and writes LMDB/PNG plus provenance.jsonl and metadata.jsonl (font_sha256, source_sha256).',
    },
    {
      id: 'inspect',
      label: '03 · Stdlib Offline Eval & real_doc_v1',
      role: 'Benchmark Harness',
      detail:
        'evaluation.py and benchmark (freeze, verify, compare) score ID-matched external transcripts offline against the 103-line, 6-document real_doc_v1 suite and Tesseract 5.5.4 baseline.',
    },
  ],
  albert: [
    {
      id: 'intake',
      label: '01 · Albert Coordinator & Nora',
      role: 'Scope & Investigation',
      detail:
        'Albert scopes observable acceptance, runs prerequisite checks, handles routine Git operations, and never edits code; Nora handles read-only investigation when concrete knowledge or contracts are missing.',
    },
    {
      id: 'dispatch',
      label: '02 · Felix, Vera & Iris Subagents',
      role: 'Native Harness Crew',
      detail:
        'Felix acts as the single writer per shared checkout and runs focused checks; Vera performs independent read-only diff review; Iris executes user-facing smoke and E2E checks without inventing passes.',
    },
    {
      id: 'verify',
      label: '03 · ./install.sh & Recovery Cap',
      role: 'Installer & Guardrails',
      detail:
        'Installs managed AGENTS.md/CLAUDE.md blocks and profiles into Pi 1.1.0+ and Claude Code (optional --with-web / --with-jev), enforces a two-round recovery/re-review cap, and marks absent checks NOT RUN.',
    },
  ],
  kanade: [
    {
      id: 'shell',
      label: '01 · crates/runtime Wayland + Vulkan',
      role: 'GPU Rendering Runtime',
      detail:
        'Custom Wayland layer-shell and Vulkan GPU runtime (crates/runtime/src/graphics/ shaders continuous.wgsl, passes.wgsl, quads.wgsl, shader.wgsl) paired with root crate shaders (src/blob.wgsl, src/pane.wgsl, src/shadow.wgsl), rendering strictly on content damage (1 frame/minute at Island Rest).',
    },
    {
      id: 'ipc',
      label: '02 · Island, 20 Surfaces & Session Shell',
      role: 'Desktop Interaction',
      detail:
        'Morphs across Rest, Compact, Split, Peek, Expanded, Satellites, and PipeWire Privacy cluster dots; hosts 20 Surfaces (Media, Launcher, Controls, Emoji, Clipboard, Capture, Wallpapers, Files, Auth), Banners, Desk, and Dock (crown/keystone/fold).',
    },
    {
      id: 'daemon',
      label: '03 · crates/lock & IPC CLI',
      role: 'Lock & Compositor IPC',
      detail:
        'Dedicated-Wayland-connection PAM locker plus kanade sddm theme generator, targeting Arch Linux niri/Umbriel IPC sockets alongside kanade <verb|activity|ui|doctor> scripting.',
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
  kind: 'ocr-foundry' | 'albert' | 'kanade' | 'khmer-asr' | 'khmer-tts' | keyof typeof projectFlows;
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
                className={`block font-mono text-xs uppercase tracking-[0.08em] ${
                  active ? 'text-[#F7F7F2]/80' : 'text-[#656A67]'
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
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#3548D5]">
          Module Boundary · {selected.role}
        </span>
        <p className="mt-2 text-sm leading-[1.6] text-[#17191B]">
          {selected.detail}
        </p>
      </div>
    </TechnicalFigure>
  );
}
