import { TechnicalFigure } from '../TechnicalFigure';

interface NoteInlineDiagramProps {
  kind: 'ocr-pipeline' | 'agent-handoff' | 'memory-recurrence' | 'script-complexity';
  figureNumber: string;
  caption: string;
}

export function NoteInlineDiagram({
  kind,
  figureNumber,
  caption,
}: NoteInlineDiagramProps) {
  return (
    <TechnicalFigure
      figureNumber={figureNumber}
      kindLabel="Conceptual Diagram"
      caption={caption}
      className="my-8"
    >
      {kind === 'ocr-pipeline' && (
        <svg viewBox="0 0 560 170" className="w-full h-auto" role="img" aria-label="Comparison of Latin vs Khmer vertical bounding envelopes">
          {/* Latin box */}
          <rect x="24" y="34" width="220" height="96" fill="#EFEFE8" stroke="#DCDDD5" />
          <text x="36" y="54" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">LATIN ENVELOPE</text>
          <rect x="44" y="74" width="168" height="28" fill="none" stroke="#17191B" strokeWidth="1.2" />
          <text x="52" y="93" fill="#17191B" fontSize="14" fontFamily="Instrument Sans, sans-serif">
            Reading order sample
          </text>

          {/* Khmer stacked box */}
          <rect x="276" y="34" width="260" height="96" fill="#EFEFE8" stroke="#DCDDD5" />
          <text x="288" y="54" fill="#485BFF" fontSize="10" fontFamily="IBM Plex Mono, monospace">KHMER STACKED ENVELOPE (+PAD_Y)</text>
          <rect x="294" y="64" width="222" height="48" fill="none" stroke="#485BFF" strokeWidth="1.4" />
          <line x1="294" y1="78" x2="516" y2="78" stroke="#485BFF" strokeDasharray="3 3" strokeOpacity="0.5" />
          <line x1="294" y1="98" x2="516" y2="98" stroke="#485BFF" strokeDasharray="3 3" strokeOpacity="0.5" />
          <text x="304" y="93" fill="#17191B" fontSize="16" fontFamily="Instrument Sans, sans-serif">
            ស្តង់ដារបច្ចេកវិទ្យា
          </text>
        </svg>
      )}

      {kind === 'agent-handoff' && (
        <svg viewBox="0 0 560 150" className="w-full h-auto" role="img" aria-label="Bounded channel separating Debugger and Fixer">
          <rect x="20" y="32" width="144" height="84" fill="#F7F7F2" stroke="#17191B" />
          <text x="34" y="56" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">DIAGNOSIS</text>
          <text x="34" y="78" fill="#17191B" fontSize="14" fontWeight="600" fontFamily="Instrument Sans, sans-serif">Debugger</text>
          <text x="34" y="98" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">Read + Test</text>

          <line x1="164" y1="74" x2="218" y2="74" stroke="#485BFF" strokeWidth="1.5" />
          <rect x="218" y="42" width="124" height="64" fill="#F7F7F2" stroke="#485BFF" strokeWidth="1.4" />
          <text x="232" y="66" fill="#485BFF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">SCHEMA BOUNDARY</text>
          <text x="232" y="86" fill="#17191B" fontSize="11" fontFamily="IBM Plex Mono, monospace">FaultHandoff</text>
          <line x1="342" y1="74" x2="396" y2="74" stroke="#485BFF" strokeWidth="1.5" />

          <rect x="396" y="32" width="144" height="84" fill="#F7F7F2" stroke="#17191B" />
          <text x="410" y="56" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">REPAIR</text>
          <text x="410" y="78" fill="#17191B" fontSize="14" fontWeight="600" fontFamily="Instrument Sans, sans-serif">Fixer</text>
          <text x="410" y="98" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">Scoped Patch</text>
        </svg>
      )}

      {kind === 'memory-recurrence' && (
        <svg viewBox="0 0 560 150" className="w-full h-auto" role="img" aria-label="Recurrent predictive memory state feedback loop">
          <rect x="30" y="54" width="90" height="44" fill="#F7F7F2" stroke="#17191B" />
          <text x="46" y="80" fill="#17191B" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">x_t Input</text>
          <line x1="120" y1="76" x2="178" y2="76" stroke="#17191B" strokeWidth="1.2" />

          <rect x="178" y="44" width="136" height="64" fill="#F7F7F2" stroke="#485BFF" strokeWidth="1.4" />
          <text x="194" y="68" fill="#485BFF" fontSize="10" fontFamily="IBM Plex Mono, monospace">RESIDUAL GATE</text>
          <text x="194" y="88" fill="#17191B" fontSize="12" fontFamily="IBM Plex Mono, monospace">e_t = x_t - x̂_t</text>

          <line x1="314" y1="76" x2="376" y2="76" stroke="#485BFF" strokeWidth="1.4" />
          <rect x="376" y="54" width="150" height="44" fill="#F7F7F2" stroke="#17191B" />
          <text x="392" y="80" fill="#17191B" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">State h_t</text>

          <path d="M 451 54 L 451 22 L 246 22 L 246 44" fill="none" stroke="#737775" strokeDasharray="3 3" />
          <text x="302" y="16" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">PREDICT PRIOR f_pred(h_{'{t-1}'})</text>
        </svg>
      )}

      {kind === 'script-complexity' && (
        <svg viewBox="0 0 560 150" className="w-full h-auto" role="img" aria-label="Shared normalization layer connecting OCR, ASR, and TTS">
          <rect x="32" y="24" width="144" height="40" fill="#F7F7F2" stroke="#17191B" />
          <text x="48" y="48" fill="#17191B" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">OCR · Visual</text>
          <rect x="208" y="24" width="144" height="40" fill="#F7F7F2" stroke="#17191B" />
          <text x="224" y="48" fill="#17191B" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">ASR · Audio</text>
          <rect x="384" y="24" width="144" height="40" fill="#F7F7F2" stroke="#17191B" />
          <text x="400" y="48" fill="#17191B" fontSize="11.5" fontFamily="IBM Plex Mono, monospace">TTS · Speech</text>

          <line x1="104" y1="64" x2="104" y2="92" stroke="#485BFF" />
          <line x1="280" y1="64" x2="280" y2="92" stroke="#485BFF" />
          <line x1="456" y1="64" x2="456" y2="92" stroke="#485BFF" />

          <rect x="32" y="92" width="496" height="38" fill="#EFEFE8" stroke="#485BFF" strokeWidth="1.25" />
          <text x="52" y="115" fill="#17191B" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            SHARED SUBSTRATE: Canonical Unicode · Zero-Space Word Bounds · Bilingual Code-Switching
          </text>
        </svg>
      )}
    </TechnicalFigure>
  );
}
