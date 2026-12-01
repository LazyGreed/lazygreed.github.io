import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { computePmmTrajectory } from '../../lib/portfolioLogic';
import { TechnicalFigure } from '../TechnicalFigure';
import { InlineMath } from '../MathFormula';

const SLOT_LABELS = [
  'Ring Slot 0 · Opening 128ch Stride',
  'Ring Slot 1 · Prior Context Stride',
  'Ring Slot 2 · Local Filler Stride',
  'Ring Slot 3 · Topic Shift Stride',
];

export function PmmDiagram() {
  const trajectory = useMemo(() => computePmmTrajectory(), []);
  const [stepIdx, setStepIdx] = useState(1);
  const current = trajectory[stepIdx];

  return (
    <TechnicalFigure
      figureNumber="FIG. 03.A"
      kindLabel="Illustrative Simulation: Synthetic Toy Sequence (SSMMemoryModel Concept)"
      caption="Illustrative toy-sequence step-through modeled after Remli-KM's SSMMemoryModel (read committed 128 x 64-d FP32 ring slots before writing completed 128-char document-absolute strides). Values are synthetic toy numbers, not trained model metrics."
    >
      {/* Sequence step controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCDDD5] pb-4">
        <div className="flex flex-wrap gap-1.5">
          {trajectory.map((item, idx) => {
            const active = idx === stepIdx;
            return (
              <button
                key={item.token}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`px-2.5 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#485BFF] bg-[#485BFF] text-[#F7F7F2]'
                    : 'border-[#DCDDD5] bg-[#F7F7F2] text-[#17191B] hover:border-[#17191B]'
                }`}
              >
                {item.token}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
            disabled={stepIdx === 0}
            aria-label="Previous sequence step"
            className="inline-flex h-8 w-8 items-center justify-center border border-[#DCDDD5] text-[#17191B] disabled:opacity-35 hover:border-[#17191B] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((prev) => Math.min(trajectory.length - 1, prev + 1))}
            disabled={stepIdx === trajectory.length - 1}
            aria-label="Next sequence step"
            className="inline-flex h-8 w-8 items-center justify-center border border-[#DCDDD5] text-[#17191B] disabled:opacity-35 hover:border-[#17191B] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            aria-label="Reset sequence to step 0"
            className="inline-flex h-8 px-2.5 items-center gap-1 border border-[#DCDDD5] font-mono text-[11px] text-[#737775] hover:border-[#17191B] hover:text-[#17191B] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* State & Gate Readout */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className="border border-[#DCDDD5] p-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775]">
              Simulated Gate Signals (Step {current.step})
            </span>
            <dl className="mt-3 space-y-2.5 font-mono text-xs tabular-nums">
              <div className="flex items-center justify-between">
                <dt className="text-[#656A67]">Prediction Residual <InlineMath expression={['mrow', ['mo', '|'], ['msub', ['mi', 'e'], ['mi', 't']], ['mo', '|']]} formula="absolute prediction residual" /></dt>
                <dd className="font-medium text-[#485BFF]">{current.predictionError.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#656A67]">Write Gate <InlineMath expression={['msub', ['mi', 'g'], ['mi', 't']]} formula="g_t" /></dt>
                <dd className="font-medium text-[#17191B]">{current.writeGate.toFixed(2)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-[#656A67]">Retention Factor <InlineMath expression={['mrow', ['mo', '('], ['mn', '1'], ['mo', '−'], ['mi', 'α'], ['msub', ['mi', 'g'], ['mi', 't']], ['mo', ')']]} formula="1 minus alpha times g_t" /></dt>
                <dd className="font-medium text-[#17191B]">{current.retentionGate.toFixed(2)}</dd>
              </div>
            </dl>
          </div>

          <div className="border border-[#DCDDD5] bg-[#EFEFE8]/50 p-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775]">
              Step Observation
            </span>
            <p className="mt-2 text-sm leading-[1.55] text-[#17191B]">
              {current.note}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 border border-[#DCDDD5] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#737775]">
              Simulated Ring Slot State (128x64-d Toy View, Step {current.step})
            </span>
            <span className="font-mono text-[10px] text-[#737775]">
              [0.00 - 1.00]
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {current.memorySlots.map((value, idx) => (
              <div key={SLOT_LABELS[idx]}>
                <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                  <span className="text-[#17191B]">{SLOT_LABELS[idx]}</span>
                  <span className={value > 0.6 ? 'text-[#485BFF] font-medium' : 'text-[#737775]'}>
                    {value.toFixed(2)}
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full bg-[#EFEFE8] border border-[#DCDDD5]">
                  <div
                    className="h-full transition-[width] duration-200"
                    style={{
                      width: `${Math.round(value * 100)}%`,
                      backgroundColor: value > 0.6 ? '#485BFF' : '#17191B',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TechnicalFigure>
  );
}
