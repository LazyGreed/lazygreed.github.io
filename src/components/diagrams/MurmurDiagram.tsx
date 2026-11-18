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
    title: 'Test Failure Detected',
    actor: 'Harness',
    accessScope: 'Test runner stdout/stderr',
    boundedPayload: 'AssertionError: expected boundary index 4, received 3 in parser.ts:88',
    unstructuredPayload:
      'Full 420-line test runner output + environment dump + prior unrelated test logs...',
  },
  {
    id: 'diagnose',
    index: '02',
    title: 'Debugger Isolation',
    actor: 'Debugger',
    accessScope: 'Read-only repository & test inspection (cannot edit source)',
    boundedPayload:
      'Reads parser.ts around line 88; identifies off-by-one slice condition when trailing delimiter is absent.',
    unstructuredPayload:
      'Accumulates 14 intermediate file reads, 6 speculative grep outputs, and discarded dead-end guesses.',
  },
  {
    id: 'handoff',
    index: '03',
    title: 'Compact Handoff Boundary',
    actor: 'Channel',
    accessScope: 'Schema-validated message packet only',
    boundedPayload:
      '{ target: "parser.ts:84-92", cause: "slice end omits final token", preserve: "empty input returns []" }',
    unstructuredPayload:
      'Passes entire 8,400-token debugging conversation transcript into the repair prompt.',
  },
  {
    id: 'repair',
    index: '04',
    title: 'Fixer Proposal',
    actor: 'Fixer',
    accessScope: 'Write access limited to scoped file slice (no raw test logs)',
    boundedPayload:
      'Produces minimal diff adjusting upper bound in parser.ts:88 while preserving empty-input guard.',
    unstructuredPayload:
      'Fixer re-reads files already inspected and risks anchoring on earlier discarded hypotheses.',
  },
  {
    id: 'verify',
    index: '05',
    title: 'Verification Gate',
    actor: 'Harness',
    accessScope: 'Deterministic test re-execution',
    boundedPayload:
      'Test passes → cycle terminates cleanly. On failure, only the new failure delta loops back to Debugger.',
    unstructuredPayload:
      'Growing transcript appends another round of logs onto the shared context window.',
  },
];

export function MurmurDiagram() {
  const [stepIdx, setStepIdx] = useState(2);
  const [mode, setMode] = useState<'bounded' | 'unstructured'>('bounded');
  const current = STEPS[stepIdx];

  return (
    <TechnicalFigure
      figureNumber="FIG. 02.A"
      kindLabel="Interactive Agent Boundary Explorer (Illustrative)"
      caption="Explore how Murmur isolates diagnostic observation from code repair across a compact, structured communication boundary."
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
            Bounded Channel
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
            Unstructured Dump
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
            Role A · Read / Observe
          </span>
          <h4 className="mt-1 font-sans text-base font-semibold text-[#17191B]">
            Debugger Agent
          </h4>
          <p className="mt-1.5 text-xs text-[#737775]">
            Inspects failing assertions and source files. No patch-write authority.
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
            Boundary · {mode === 'bounded' ? 'Schema Enforced' : 'Unfiltered'}
          </span>
          <h4 className="mt-1 font-sans text-base font-semibold text-[#17191B]">
            Message Channel
          </h4>
          <p className="mt-1.5 text-xs text-[#737775]">
            {mode === 'bounded'
              ? 'Passes only a compact fault artifact; blocks raw log sprawl.'
              : 'Forwards complete diagnostic history without compression.'}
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
            Role B · Patch / Edit
          </span>
          <h4 className="mt-1 font-sans text-base font-semibold text-[#17191B]">
            Fixer Agent
          </h4>
          <p className="mt-1.5 text-xs text-[#737775]">
            Receives handoff + target slice; outputs minimal patch for test verification.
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
