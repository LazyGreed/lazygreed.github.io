import { useState } from 'react';
import { TechnicalFigure } from '../TechnicalFigure';

interface StepDef {
  id: string;
  index: string;
  title: string;
  actor: 'Harness' | 'Debugger' | 'Channel' | 'Fixer';
  accessScope: string;
  boundedPayload: string;
  unstructuredPayload: string;
}

const STEPS: StepDef[] = [
  {
    id: 'fail',
    index: '01',
    title: 'Harness Failure (src/experiment.ts)',
    actor: 'Harness',
    accessScope: 'Withheld test cases & diagnostic output',
    boundedPayload:
      'Fixture fails diagnostic cases with MURMUR_CANARY_9f3a withheld from handoff; observed suite passes 0/8 held-out checks.',
    unstructuredPayload:
      'Source-only arm receives { task, source, handoff: "" } directly without running any diagnoser call.',
  },
  {
    id: 'diagnose',
    index: '02',
    title: 'Debugger Isolation (src/child.ts)',
    actor: 'Debugger',
    accessScope: 'Pi via stdin in fresh temp dir (-tools -mcp -extensions -skills)',
    boundedPayload:
      'Diagnoser reads module source + diagnostic trace in isolated temp dir and proposes 5-key JSON or direct English prose <= 2,048 B.',
    unstructuredPayload:
      'Skipped completely in --baseline-only / source arm; only one fixer call runs per task.',
  },
  {
    id: 'handoff',
    index: '03',
    title: 'Channel Boundary (src/channel.ts)',
    actor: 'Channel',
    accessScope: '2,048 UTF-8 byte budget, canary & >=24-char verbatim redaction',
    boundedPayload:
      '{"failure_class":"surrogate_split","locus":"lib/parse.js:42","evidence":"tail code unit drops","uncertainty":"check empty string","constraints":"preserve array keys"}',
    unstructuredPayload:
      'handoff: "" (0 B diagnostic payload; blank control delivers 5 keys with "N/A" to isolate schema shape vs content).',
  },
  {
    id: 'repair',
    index: '04',
    title: 'Fixer Sandbox',
    actor: 'Fixer',
    accessScope: 'Buggy module source + 2,048 B handoff (no held-out tests)',
    boundedPayload:
      'Fixer generates candidate ES module from source + redacted handoff; fail-closed gate rejects over-budget (>2,048 B) or empty payloads.',
    unstructuredPayload:
      'Fixer inspects source directly; in retry-policy-20261117, source resolved 10/12 blocks (110/112 cases) vs schema 9/12 (98/112) and blank 10/12.',
  },
  {
    id: 'verify',
    index: '05',
    title: 'Bwrap Verification',
    actor: 'Harness',
    accessScope: 'Unshared networkless bubblewrap (/usr/bin/bwrap) + SHA-256 manifest',
    boundedPayload:
      'Candidate ES module executes in networkless bwrap; prompt-accounting-20261118 & Stage 1 raw-bridge-c-20261120 closed null on clean fixtures.',
    unstructuredPayload:
      'Source baseline scored 10/12 (88/104 cases) vs raw-excerpt 9/12 (81/104, +21.81% tokens) in Stage 1; Stage 2 (32-64 KB noisy CI traces) remains open.',
  },
];

export function MurmurDiagram() {
  const [stepIdx, setStepIdx] = useState(2);
  const [mode, setMode] = useState<'bounded' | 'unstructured'>('bounded');
  const current = STEPS[stepIdx];

  return (
    <TechnicalFigure
      figureNumber="FIG. 02.A"
      kindLabel="Protocol Explorer: Closed Null Study (2026-11-17 / 2026-11-18)"
      caption="Compare Murmur's 2,048-byte fail-closed handoff path (src/channel.ts, src/child.ts, bwrap sandbox) against the source-only baseline across retry-policy-20261117 and Stage 1 clean-fixture runs."
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCDDD5] pb-4">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Murmur handoff protocol steps">
          {STEPS.map((step, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStepIdx(idx)}
                className={`px-3 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                    : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
                }`}
              >
                {step.index} · {step.actor}
              </button>
            );
          })}
        </div>

        <div className="flex items-center border border-[#DCDDD5] p-0.5">
          <button
            type="button"
            onClick={() => setMode('bounded')}
            className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.05em] cursor-pointer ${
              mode === 'bounded'
                ? 'bg-[#17191B] text-[#F7F7F2]'
                : 'text-[#737775] hover:text-[#17191B]'
            }`}
          >
            Bounded Schema (2,048 B)
          </button>
          <button
            type="button"
            onClick={() => setMode('unstructured')}
            className={`px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.05em] cursor-pointer ${
              mode === 'unstructured'
                ? 'bg-[#17191B] text-[#F7F7F2]'
                : 'text-[#737775] hover:text-[#17191B]'
            }`}
          >
            Source Only (Baseline)
          </button>
        </div>
      </div>

      {/* Role topology bar */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div
          className={`border p-4 transition-colors ${
            current.actor === 'Debugger'
              ? 'border-[#485BFF] bg-[#485BFF]/5'
              : 'border-[#DCDDD5] bg-[#F7F7F2]'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775]">
            Role A · Pi Stdin (No Tools)
          </span>
          <h4 className="mt-1 font-sans text-base font-semibold text-[#17191B]">
            Diagnoser Call
          </h4>
          <p className="mt-1.5 text-xs text-[#737775]">
            Runs in fresh temp dir with tools, MCP, extensions, and skills disabled.
          </p>
        </div>

        <div
          className={`border p-4 transition-colors ${
            current.actor === 'Channel'
              ? 'border-[#485BFF] bg-[#485BFF]/5'
              : 'border-[#DCDDD5] bg-[#F7F7F2]'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#485BFF]">
            Boundary · {mode === 'bounded' ? '2,048 B Fail-Closed' : '0 B Empty Handoff'}
          </span>
          <h4 className="mt-1 font-sans text-base font-semibold text-[#17191B]">
            src/channel.ts
          </h4>
          <p className="mt-1.5 text-xs text-[#737775]">
            {mode === 'bounded'
              ? 'Enforces 5 keys, canary MURMUR_CANARY_9f3a & >=24-char verbatim line redaction.'
              : 'Baseline passes empty handoff; blank control passes 5 keys set to "N/A".'}
          </p>
        </div>

        <div
          className={`border p-4 transition-colors ${
            current.actor === 'Fixer'
              ? 'border-[#485BFF] bg-[#485BFF]/5'
              : 'border-[#DCDDD5] bg-[#F7F7F2]'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775]">
            Role B · bwrap Evaluation
          </span>
          <h4 className="mt-1 font-sans text-base font-semibold text-[#17191B]">
            Fixer &amp; Sandbox
          </h4>
          <p className="mt-1.5 text-xs text-[#737775]">
            Candidate ES modules run inside unshared networkless bubblewrap against held-out cases.
          </p>
        </div>
      </div>

      {/* Active step detail */}
      <div className="mt-4 border border-[#DCDDD5] bg-[#EFEFE8]/50 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-sans text-lg font-semibold text-[#17191B]">
            {current.index}. {current.title}
          </h3>
          <span className="font-mono text-[11px] text-[#737775]">
            Scope: {current.accessScope}
          </span>
        </div>
        <pre className="mt-3 overflow-x-auto border border-[#DCDDD5] bg-[#F7F7F2] p-3 font-mono text-xs leading-relaxed text-[#17191B] whitespace-pre-wrap">
          {mode === 'bounded' ? current.boundedPayload : current.unstructuredPayload}
        </pre>
      </div>
    </TechnicalFigure>
  );
}
