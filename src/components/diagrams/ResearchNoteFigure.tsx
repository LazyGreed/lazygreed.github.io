import { useId } from 'react';
import type { ReactNode } from 'react';
import type { ResearchChartBlock, ResearchChartPanel, ResearchFlowBlock } from '../../types/portfolio';

type ResearchFigureBlock = ResearchChartBlock | ResearchFlowBlock;

function FigureFrame({ block, kind, children }: {
  block: ResearchFigureBlock;
  kind: string;
  children: ReactNode;
}) {
  const titleId = useId();
  const captionId = useId();
  return (
    <figure
      className="my-9 min-w-0 border border-[#DCDDD5] bg-[#F7F7F2]"
      aria-labelledby={titleId}
      aria-describedby={captionId}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCDDD5] px-4 py-3 font-mono text-xs uppercase tracking-[0.06em] text-[#656A67]">
        <span>{block.figureNumber}</span>
        <span>{kind}</span>
      </div>
      <div className="p-4 sm:p-6">
        <h3 id={titleId} className="mb-5 font-sans text-lg font-semibold leading-snug text-[#17191B]">{block.title}</h3>
        {children}
      </div>
      <figcaption id={captionId} className="border-t border-[#DCDDD5] article-prose px-4 py-4 text-sm leading-relaxed text-[#656A67]">
        {block.caption}
      </figcaption>
    </figure>
  );
}

function formatValue(value: number, precision: number) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(value);
}

function ChartPanel({ panel }: { panel: ResearchChartPanel }) {
  const label = useId();
  const pct = (value: number) => `${(value / panel.max) * 100}%`;
  const format = (value: number) => formatValue(value, panel.precision);
  return (
    <section aria-labelledby={label} className="min-w-0 border-t border-[#DCDDD5] pt-4 first:border-t-0 first:pt-0">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 id={label} className="font-sans text-base font-semibold text-[#17191B]">{panel.title}</h4>
        <span className="font-mono text-xs text-[#656A67]">{panel.unit}</span>
      </div>
      {panel.reference && (
        <p className="mb-3 flex items-center gap-2 text-xs text-[#656A67]">
          <span aria-hidden="true" className="h-3 border-l-2 border-dashed border-[#17191B]" />
          <span>{panel.reference.label}: <span className="font-mono tabular-nums text-[#17191B]">{format(panel.reference.value)}</span></span>
        </p>
      )}
      <ul className="space-y-4" aria-label={panel.unit}>
        {panel.rows.map((row) => (
          <li key={row.label}>
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <span className="min-w-0 text-sm leading-snug text-[#17191B] [overflow-wrap:anywhere]">{row.label}</span>
              <span className="font-mono text-sm font-medium tabular-nums text-[#17191B]">{format(row.value)}</span>
            </div>
            <div aria-hidden="true" className="relative h-6 border border-[#DCDDD5] bg-[#EFEFE8]">
              {[25, 50, 75].map((tick) => (
                <span key={tick} className="absolute inset-y-0 border-l border-[#DCDDD5]" style={{ left: `${tick}%` }} />
              ))}
              {row.interval ? (
                <>
                  <span className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-[#17191B]" style={{ left: pct(row.interval[0]), width: pct(row.interval[1] - row.interval[0]) }} />
                  {row.interval.map((bound, i) => (
                    <span key={i} className="absolute top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-[#17191B]" style={{ left: pct(bound) }} />
                  ))}
                  <span className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F7F7F2] ${row.highlight ? 'bg-[#485BFF]' : 'bg-[#17191B]'}`} style={{ left: pct(row.value) }} />
                </>
              ) : (
                <span className={`absolute inset-y-0 left-0 ${row.highlight ? 'bg-[#485BFF]' : 'bg-[#656A67]'}`} style={{ width: pct(row.value) }} />
              )}
              {panel.reference && (
                <span className="absolute -inset-y-1 border-l-2 border-dashed border-[#17191B]" style={{ left: pct(panel.reference.value), transform: panel.reference.value === panel.max ? 'translateX(-2px)' : undefined }} />
              )}
            </div>
            {row.interval && <div className="mt-1 text-xs font-mono tabular-nums text-[#656A67]">Reported interval: [{format(row.interval[0])}, {format(row.interval[1])}]</div>}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mt-2 flex items-center justify-between font-mono text-xs tabular-nums text-[#656A67]">
        <span>0</span><span>{format(panel.max)}</span>
      </div>
    </section>
  );
}

export function ResearchChartFigure({ block }: { block: ResearchChartBlock }) {
  const intervals = block.panels.some((panel) => panel.rows.some((row) => row.interval));
  return (
    <FigureFrame block={block} kind={intervals ? 'Reported estimates & intervals' : 'Reported measurements'}>
      <div className="space-y-6">
        {block.panels.map((panel) => <ChartPanel key={panel.title} panel={panel} />)}
      </div>
    </FigureFrame>
  );
}

function Step({ step, index, emphasized = false }: {
  step: ResearchFlowBlock['steps'][number];
  index: number;
  emphasized?: boolean;
}) {
  return (
    <div className={`min-w-0 h-full border p-3 sm:p-4 ${emphasized ? 'border-[#485BFF] bg-[#485BFF]/5' : 'border-[#DCDDD5] bg-[#EFEFE8]/55'}`}>
      <span aria-hidden="true" className="font-mono text-xs font-medium text-[#485BFF]">{String(index + 1).padStart(2, '0')}</span>
      <div className="mt-1 font-sans text-sm font-semibold text-[#17191B] [overflow-wrap:anywhere]">{step.label}</div>
      <p className="mt-1.5 text-xs leading-relaxed text-[#656A67] [overflow-wrap:anywhere]">{step.detail}</p>
    </div>
  );
}

export function ResearchFlowFigure({ block }: { block: ResearchFlowBlock }) {
  return (
    <FigureFrame block={block} kind="Conceptual schematic">
      {block.layout === 'branch' ? (
        <div className="space-y-0">
          <div className="mx-auto max-w-sm"><Step step={block.steps[0]} index={0} emphasized /></div>
          <div aria-hidden="true" className="mx-auto h-5 w-px bg-[#485BFF]" />
          <div aria-hidden="true" className="mb-2 text-center font-mono text-xs text-[#656A67]">BRANCHES / ALTERNATIVES</div>
          <ul className="relative grid gap-3 border-t border-[#485BFF] pt-4 sm:grid-cols-3">
            {block.steps.slice(1).map((step, i) => (
              <li key={step.label} className="relative min-w-0">
                <span aria-hidden="true" className="absolute -top-4 left-1/2 h-4 border-l border-[#485BFF]" />
                <Step step={step} index={i + 1} />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ol className="space-y-3">
          {block.steps.map((step, i) => (
            <li key={step.label}>
              {i > 0 && <div aria-hidden="true" className="mb-3 flex justify-center font-mono text-lg leading-none text-[#485BFF]">↓</div>}
              <Step step={step} index={i} emphasized={i === 0} />
            </li>
          ))}
        </ol>
      )}
    </FigureFrame>
  );
}
