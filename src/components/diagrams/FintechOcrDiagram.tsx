import { useState } from 'react';
import { TechnicalFigure } from '../TechnicalFigure';

type StageId = 'preprocess' | 'detect' | 'recognize' | 'reconstruct';

interface StageDef {
  id: StageId;
  step: string;
  label: string;
  componentRole: string;
  explanation: string;
  boundaryNote: string;
}

const STAGES: StageDef[] = [
  {
    id: 'preprocess',
    step: '01',
    label: 'Preprocessing',
    componentRole: 'Project Pipeline Stage: Page Normalization',
    explanation:
      'Normalizes contrast, estimates subtle page skew, and preserves crisp stroke edges before detection so thin Khmer vowel marks do not merge with noise.',
    boundaryNote: 'Conceptual preview: deskew angle alignment & luminance normalization.',
  },
  {
    id: 'detect',
    step: '02',
    label: 'Text Detection',
    componentRole: 'Project Pipeline Stage: Script-Aware Line Boxes',
    explanation:
      'Locates text regions with asymmetric vertical padding tailored for stacked Khmer subscript consonants and upper diacritics alongside shorter Latin words.',
    boundaryNote: 'Conceptual preview: vertical envelopes avoid clipping coeng subscripts.',
  },
  {
    id: 'recognize',
    step: '03',
    label: 'Text Recognition',
    componentRole: 'Project Pipeline Stage: Bilingual Sequence Decoder',
    explanation:
      'Decodes normalized line strips on CPU into Unicode sequences covering both Khmer orthographic clusters and interleaved English tokens.',
    boundaryNote: 'Illustrative decoded text strings shown below (not a live OCR API call).',
  },
  {
    id: 'reconstruct',
    step: '04',
    label: 'Document Reconstruction',
    componentRole: 'Project Pipeline Stage: Reading Order & Blocks',
    explanation:
      'Groups decoded lines into logical paragraphs and multi-column reading paths so structured output preserves page hierarchy.',
    boundaryNote: 'Conceptual preview: directed reading-order links [1] → [2] → [3].',
  },
];

export function FintechOcrDiagram() {
  const [activeStage, setActiveStage] = useState<StageId>('detect');
  const stage = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];

  return (
    <TechnicalFigure
      figureNumber="FIG. 01.A"
      kindLabel="Interactive Pipeline Concept (Non-Live Illustration)"
      caption="Conceptual walkthrough of FinTech OCR's four-stage document-understanding flow. Text boxes and overlays illustrate architectural boundaries rather than live inference output."
    >
      {/* Stage selector */}
      <div
        role="tablist"
        aria-label="FinTech OCR pipeline stages"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {STAGES.map((item) => {
          const active = item.id === activeStage;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveStage(item.id)}
              className={`border px-3 py-2.5 text-left transition-colors cursor-pointer ${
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
                Stage {item.step}
              </span>
              <span className="mt-0.5 block font-sans text-xs sm:text-sm font-semibold">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Document Canvas + Stage Context */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 border border-[#DCDDD5] bg-[#EFEFE8]/50 p-4">
          <svg
            viewBox="0 0 480 280"
            className="w-full h-auto"
            role="img"
            aria-label={`Illustrative Khmer-English document page showing ${stage.label} stage`}
          >
            {/* Paper sheet */}
            <rect
              x="22"
              y="16"
              width="436"
              height="248"
              fill="#F7F7F2"
              stroke={activeStage === 'preprocess' ? '#485BFF' : '#DCDDD5'}
              strokeWidth={activeStage === 'preprocess' ? 1.5 : 1}
            />

            {/* Preprocessing alignment grid */}
            {activeStage === 'preprocess' && (
              <g opacity="0.55">
                {[56, 96, 136, 176, 216].map((y) => (
                  <line key={y} x1="34" y1={y} x2="446" y2={y} stroke="#485BFF" strokeDasharray="3 4" strokeWidth="0.8" />
                ))}
                <text x="36" y="34" fill="#485BFF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  DESKEW +0.4° · ADAPTIVE CONTRAST
                </text>
              </g>
            )}

            {/* Sample Title Line (Khmer + English) */}
            <text x="44" y="64" fill="#17191B" fontSize="16" fontWeight="600" fontFamily="Instrument Sans, sans-serif">
              ឯកសារបច្ចេកទេស · Technical Note
            </text>
            {(activeStage === 'detect' || activeStage === 'recognize' || activeStage === 'reconstruct') && (
              <rect
                x="38"
                y="42"
                width="292"
                height="32"
                fill="none"
                stroke="#485BFF"
                strokeWidth="1.25"
                strokeDasharray={activeStage === 'detect' ? 'none' : '4 3'}
              />
            )}

            {/* Sample Line 2 (Stacked Khmer clusters) */}
            <text x="44" y="114" fill="#17191B" fontSize="14.5" fontFamily="Instrument Sans, sans-serif">
              ការវិភាគរចនាសម្ព័ន្ធទំព័រ និងលំដាប់អាន
            </text>
            {activeStage === 'detect' && (
              <>
                <rect x="38" y="92" width="320" height="34" fill="#485BFF" fillOpacity="0.06" stroke="#485BFF" strokeWidth="1.25" />
                <text x="364" y="112" fill="#485BFF" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                  +PAD_Y
                </text>
              </>
            )}

            {/* Two columns below */}
            <text x="44" y="164" fill="#17191B" fontSize="12.5" fontFamily="Instrument Sans, sans-serif">
              ១. ការស្វែងរកប្លុកអក្សរ
            </text>
            <text x="44" y="186" fill="#737775" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
              CPU-first inference path
            </text>

            <text x="256" y="164" fill="#17191B" fontSize="12.5" fontFamily="Instrument Sans, sans-serif">
              ២. លំដាប់ការអានអត្ថបទ
            </text>
            <text x="256" y="186" fill="#737775" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
              Bilingual token stream
            </text>

            {activeStage === 'detect' && (
              <>
                <rect x="38" y="146" width="186" height="52" fill="none" stroke="#17191B" strokeWidth="1" />
                <rect x="248" y="146" width="190" height="52" fill="none" stroke="#17191B" strokeWidth="1" />
              </>
            )}

            {activeStage === 'recognize' && (
              <g>
                <rect x="38" y="212" width="400" height="38" fill="#17191B" />
                <text x="48" y="229" fill="#F7F7F2" fontSize="9" fontFamily="IBM Plex Mono, monospace">
                  ILLUSTRATIVE DECODED STREAM:
                </text>
                <text x="48" y="242" fill="#9EB0FF" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  [KH] ការវិភាគរចនាសម្ព័ន្ធទំព័រ → [EN] CPU-first inference path
                </text>
              </g>
            )}

            {activeStage === 'reconstruct' && (
              <g>
                <rect x="38" y="144" width="188" height="54" fill="none" stroke="#485BFF" strokeWidth="1.2" />
                <rect x="246" y="144" width="192" height="54" fill="none" stroke="#485BFF" strokeWidth="1.2" />
                <circle cx="38" cy="42" r="9" fill="#485BFF" />
                <text x="35" y="45.5" fill="#F7F7F2" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">1</text>
                <circle cx="38" cy="144" r="9" fill="#485BFF" />
                <text x="35" y="147.5" fill="#F7F7F2" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">2</text>
                <circle cx="246" cy="144" r="9" fill="#485BFF" />
                <text x="243" y="147.5" fill="#F7F7F2" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">3</text>
                <path d="M 130 74 L 130 144 M 226 170 L 246 170" stroke="#485BFF" strokeWidth="1.4" strokeDasharray="3 2" />
              </g>
            )}
          </svg>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between border border-[#DCDDD5] p-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#485BFF]">
              {stage.componentRole}
            </span>
            <h3 className="mt-2 font-sans text-xl font-semibold text-[#17191B]">
              {stage.step}. {stage.label}
            </h3>
            <p className="mt-3 text-sm leading-[1.6] text-[#17191B]">
              {stage.explanation}
            </p>
          </div>

          <div className="mt-6 border-t border-[#DCDDD5] pt-3 font-mono text-xs text-[#737775]">
            {stage.boundaryNote}
          </div>
        </div>
      </div>
    </TechnicalFigure>
  );
}
