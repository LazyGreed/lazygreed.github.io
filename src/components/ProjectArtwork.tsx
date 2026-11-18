import { Project } from '../types/portfolio';

interface ProjectArtworkProps {
  type: Project['diagramType'];
  isActive?: boolean;
  className?: string;
}

export function ProjectArtwork({
  type,
  isActive = false,
  className = '',
}: ProjectArtworkProps) {
  const accent = isActive ? '#485BFF' : '#17191B';
  const cobalt = '#485BFF';

  switch (type) {
    case 'fintech-ocr':
      return (
        <svg
          viewBox="0 0 640 320"
          className={`w-full h-auto ${className}`}
          fill="none"
          aria-hidden="true"
        >
          {/* Document sheet frame */}
          <rect x="24" y="20" width="380" height="280" fill="#F7F7F2" stroke="#DCDDD5" strokeWidth="1.2" />
          {/* Header block bounding box */}
          <rect
            x="48"
            y="44"
            width="232"
            height="34"
            stroke={cobalt}
            strokeWidth="1.25"
            strokeDasharray={isActive ? 'none' : '4 3'}
          />
          <text x="56" y="66" fill="#17191B" fontSize="15" fontFamily="Instrument Sans, sans-serif">
            អក្សរខ្មែរ · Document Line 01
          </text>
          <text x="288" y="56" fill={cobalt} fontSize="10" fontFamily="IBM Plex Mono, monospace">
            BOX_01 [H:34]
          </text>

          {/* Stacked Khmer glyph envelope illustration */}
          <rect x="48" y="96" width="318" height="58" stroke={accent} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="48" y1="114" x2="366" y2="114" stroke="#DCDDD5" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="48" y1="138" x2="366" y2="138" stroke="#DCDDD5" strokeWidth="1" strokeDasharray="2 3" />
          <text x="58" y="132" fill="#17191B" fontSize="18" fontFamily="Instrument Sans, sans-serif">
            ស្តង់ដារបច្ចេកវិទ្យា + CPU
          </text>
          <text x="50" y="168" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            SUBSCRIPT &amp; UPPER VOWEL ENVELOPE
          </text>

          {/* Mixed English + Khmer reading order blocks */}
          <rect x="48" y="186" width="150" height="86" stroke="#DCDDD5" strokeWidth="1" />
          <rect x="214" y="186" width="152" height="86" stroke="#DCDDD5" strokeWidth="1" />
          <line x1="60" y1="210" x2="180" y2="210" stroke="#17191B" strokeOpacity="0.25" strokeWidth="4" />
          <line x1="60" y1="226" x2="165" y2="226" stroke="#17191B" strokeOpacity="0.18" strokeWidth="4" />
          <line x1="60" y1="242" x2="145" y2="242" stroke="#17191B" strokeOpacity="0.18" strokeWidth="4" />

          <line x1="226" y1="210" x2="346" y2="210" stroke="#17191B" strokeOpacity="0.25" strokeWidth="4" />
          <line x1="226" y1="226" x2="332" y2="226" stroke="#17191B" strokeOpacity="0.18" strokeWidth="4" />

          {/* Reading order connection vector */}
          <path
            d="M 198 225 L 214 225"
            stroke={cobalt}
            strokeWidth="1.5"
          />
          <circle cx="56" cy="194" r="7" fill={cobalt} />
          <text x="53" y="198" fill="#F7F7F2" fontSize="9" fontFamily="IBM Plex Mono, monospace">1</text>
          <circle cx="222" cy="194" r="7" fill={cobalt} />
          <text x="219" y="198" fill="#F7F7F2" fontSize="9" fontFamily="IBM Plex Mono, monospace">2</text>

          {/* Right side pipeline stack */}
          <g transform="translate(432, 34)">
            <rect x="0" y="0" width="184" height="44" fill="#F7F7F2" stroke="#DCDDD5" />
            <text x="12" y="20" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">STAGE 01</text>
            <text x="12" y="34" fill="#17191B" fontSize="12" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Preprocess &amp; Deskew</text>

            <line x1="92" y1="44" x2="92" y2="66" stroke={cobalt} strokeWidth="1.2" />

            <rect x="0" y="66" width="184" height="44" fill="#F7F7F2" stroke={cobalt} strokeWidth="1.2" />
            <text x="12" y="86" fill={cobalt} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">STAGE 02</text>
            <text x="12" y="100" fill="#17191B" fontSize="12" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Script-Aware Detection</text>

            <line x1="92" y1="110" x2="92" y2="132" stroke={cobalt} strokeWidth="1.2" />

            <rect x="0" y="132" width="184" height="44" fill="#F7F7F2" stroke="#DCDDD5" />
            <text x="12" y="152" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">STAGE 03</text>
            <text x="12" y="166" fill="#17191B" fontSize="12" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Sequence Recognition</text>

            <line x1="92" y1="176" x2="92" y2="198" stroke={cobalt} strokeWidth="1.2" />

            <rect x="0" y="198" width="184" height="44" fill="#F7F7F2" stroke="#DCDDD5" />
            <text x="12" y="218" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">STAGE 04</text>
            <text x="12" y="232" fill="#17191B" fontSize="12" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Reading Order Graph</text>
          </g>
        </svg>
      );

    case 'ocr-foundry':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          {/* Synthetic crop block */}
          <rect x="20" y="34" width="94" height="112" fill="#F7F7F2" stroke="#17191B" strokeWidth="1.1" />
          <text x="30" y="54" fill="#737775" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">SYNTH CROP</text>
          <rect x="30" y="66" width="74" height="36" fill="#EFEFE8" stroke={cobalt} strokeDasharray="3 2" />
          <text x="42" y="90" fill="#17191B" fontSize="15" fontFamily="Instrument Sans, sans-serif">ក្រុម + 02</text>
          <text x="30" y="122" fill="#737775" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">U+1780..179A</text>

          {/* Wire */}
          <line x1="114" y1="90" x2="138" y2="90" stroke={cobalt} strokeWidth="1.25" />

          {/* Normalization & label check */}
          <rect x="138" y="34" width="96" height="112" fill="#F7F7F2" stroke={cobalt} strokeWidth="1.25" />
          <text x="148" y="54" fill={cobalt} fontSize="8.5" fontFamily="IBM Plex Mono, monospace">NORMALIZE</text>
          <line x1="148" y1="64" x2="224" y2="64" stroke="#DCDDD5" />
          <text x="148" y="84" fill="#17191B" fontSize="10" fontFamily="IBM Plex Mono, monospace">• unicode order</text>
          <text x="148" y="102" fill="#17191B" fontSize="10" fontFamily="IBM Plex Mono, monospace">• padding check</text>
          <text x="148" y="120" fill="#17191B" fontSize="10" fontFamily="IBM Plex Mono, monospace">• gt verified</text>

          {/* Wire */}
          <line x1="234" y1="90" x2="256" y2="90" stroke={cobalt} strokeWidth="1.25" />

          {/* Diagnostic diff */}
          <rect x="256" y="34" width="84" height="112" fill="#F7F7F2" stroke="#17191B" strokeWidth="1.1" />
          <text x="266" y="54" fill="#737775" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">INSPECT</text>
          <rect x="266" y="70" width="64" height="18" fill="#EFEFE8" stroke="#DCDDD5" />
          <text x="272" y="82" fill="#17191B" fontSize="9" fontFamily="IBM Plex Mono, monospace">ERR: 0.0</text>
          <rect x="266" y="98" width="64" height="18" fill="#F7F7F2" stroke={accent} />
          <text x="272" y="110" fill={cobalt} fontSize="9" fontFamily="IBM Plex Mono, monospace">DIFF OK</text>
        </svg>
      );

    case 'murmur':
      return (
        <svg viewBox="0 0 420 220" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          {/* Debugger node */}
          <rect x="20" y="42" width="124" height="118" fill="#F7F7F2" stroke="#17191B" strokeWidth="1.2" />
          <text x="32" y="64" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">ISOLATED ROLE A</text>
          <text x="32" y="84" fill="#17191B" fontSize="14" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Debugger</text>
          <line x1="32" y1="98" x2="132" y2="98" stroke="#DCDDD5" />
          <text x="32" y="118" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">• traces</text>
          <text x="32" y="136" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">• hypothesis</text>

          {/* Bounded channel */}
          <line x1="144" y1="101" x2="276" y2="101" stroke={cobalt} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="168" y="75" width="84" height="52" fill="#F7F7F2" stroke={cobalt} strokeWidth="1.25" />
          <text x="178" y="96" fill={cobalt} fontSize="9" fontFamily="IBM Plex Mono, monospace">BOUNDED</text>
          <text x="178" y="110" fill="#17191B" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">Handoff</text>

          {/* Fixer node */}
          <rect x="276" y="42" width="124" height="118" fill="#F7F7F2" stroke={accent} strokeWidth="1.2" />
          <text x="288" y="64" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">ISOLATED ROLE B</text>
          <text x="288" y="84" fill="#17191B" fontSize="14" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Fixer</text>
          <line x1="288" y1="98" x2="388" y2="98" stroke="#DCDDD5" />
          <text x="288" y="118" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">• file slice</text>
          <text x="288" y="136" fill="#737775" fontSize="10" fontFamily="IBM Plex Mono, monospace">• minimal patch</text>

          {/* Verification return path */}
          <path d="M 338 160 L 338 190 L 82 190 L 82 160" stroke="#737775" strokeWidth="1" strokeDasharray="2 3" />
          <text x="155" y="184" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">TEST VERIFICATION LOOP</text>
        </svg>
      );

    case 'pmm':
      return (
        <svg viewBox="0 0 420 220" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          {/* Recurrent time steps */}
          {[0, 1, 2, 3].map((step) => {
            const x = 36 + step * 94;
            const highlight = step === 2 || (isActive && step === 3);
            return (
              <g key={step}>
                {/* State cell */}
                <rect
                  x={x}
                  y="74"
                  width="58"
                  height="58"
                  fill="#F7F7F2"
                  stroke={highlight ? cobalt : '#17191B'}
                  strokeWidth={highlight ? 1.5 : 1.1}
                />
                <text x={x + 16} y="106" fill={highlight ? cobalt : '#17191B'} fontSize="12" fontFamily="IBM Plex Mono, monospace">
                  h_{step}
                </text>

                {/* Input token arrow */}
                <line x1={x + 29} y1="168" x2={x + 29} y2="132" stroke="#737775" strokeWidth="1" />
                <text x={x + 19} y="186" fill="#737775" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                  x_{step}
                </text>

                {/* Prediction residual arc */}
                <path
                  d={`M ${x + 29} 74 C ${x + 29} 40, ${x + 56} 40, ${x + 56} 74`}
                  stroke={highlight ? cobalt : '#DCDDD5'}
                  strokeWidth="1.2"
                />
                <text x={x + 20} y="34" fill={highlight ? cobalt : '#737775'} fontSize="9" fontFamily="IBM Plex Mono, monospace">
                  Δe_{step}
                </text>

                {/* Horizontal recurrent wire */}
                {step < 3 && (
                  <line
                    x1={x + 58}
                    y1="103"
                    x2={x + 94}
                    y2="103"
                    stroke={cobalt}
                    strokeWidth="1.4"
                  />
                )}
              </g>
            );
          })}
        </svg>
      );

    case 'albert':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <rect x="24" y="64" width="76" height="44" fill="#F7F7F2" stroke="#17191B" />
          <text x="36" y="90" fill="#17191B" fontSize="11" fontFamily="IBM Plex Mono, monospace">Intake</text>
          <line x1="100" y1="86" x2="140" y2="50" stroke={cobalt} strokeWidth="1.2" />
          <line x1="100" y1="86" x2="140" y2="122" stroke="#737775" strokeWidth="1.2" />

          <rect x="140" y="28" width="84" height="42" fill="#F7F7F2" stroke={cobalt} />
          <text x="152" y="53" fill={cobalt} fontSize="11" fontFamily="IBM Plex Mono, monospace">Planner</text>

          <rect x="140" y="102" width="84" height="42" fill="#F7F7F2" stroke="#DCDDD5" />
          <text x="152" y="127" fill="#737775" fontSize="11" fontFamily="IBM Plex Mono, monospace">Tools</text>

          <line x1="224" y1="49" x2="262" y2="86" stroke={cobalt} strokeWidth="1.2" />
          <line x1="224" y1="123" x2="262" y2="86" stroke="#737775" strokeWidth="1.2" />

          <rect x="262" y="64" width="76" height="44" fill="#F7F7F2" stroke="#17191B" />
          <text x="274" y="90" fill="#17191B" fontSize="11" fontFamily="IBM Plex Mono, monospace">Verify</text>
        </svg>
      );

    case 'kanade':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <rect x="32" y="24" width="296" height="132" fill="#F7F7F2" stroke="#DCDDD5" />
          <rect x="48" y="42" width="124" height="96" fill="#F7F7F2" stroke="#17191B" />
          <text x="60" y="64" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">DESKTOP SHELL</text>
          <text x="60" y="88" fill="#17191B" fontSize="12" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Window &amp; Input</text>
          <line x1="172" y1="90" x2="206" y2="90" stroke={cobalt} strokeWidth="1.4" />
          <rect x="206" y="42" width="106" height="96" fill="#F7F7F2" stroke={cobalt} />
          <text x="218" y="64" fill={cobalt} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">LINUX IPC</text>
          <text x="218" y="88" fill="#17191B" fontSize="12" fontFamily="Instrument Sans, sans-serif" fontWeight="600">System Bus</text>
        </svg>
      );

    case 'khmer-asr':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          {/* Acoustic waveform bars */}
          {[28, 52, 78, 46, 92, 64, 38, 72, 86, 42, 60].map((h, idx) => (
            <rect
              key={idx}
              x={30 + idx * 12}
              y={90 - h / 2}
              width="5"
              height={h}
              fill={idx >= 4 && idx <= 7 ? cobalt : '#17191B'}
              fillOpacity={idx >= 4 && idx <= 7 ? 0.85 : 0.25}
            />
          ))}
          <line x1="172" y1="90" x2="206" y2="90" stroke={cobalt} strokeWidth="1.25" />
          <rect x="206" y="44" width="128" height="92" fill="#F7F7F2" stroke="#17191B" />
          <text x="218" y="66" fill="#737775" fontSize="9" fontFamily="IBM Plex Mono, monospace">CODE-SWITCHING</text>
          <text x="218" y="92" fill="#17191B" fontSize="13" fontFamily="Instrument Sans, sans-serif">ភាសា + model</text>
          <text x="218" y="118" fill={cobalt} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">KH / EN LATTICE</text>
        </svg>
      );

    case 'khmer-tts':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <rect x="24" y="46" width="96" height="86" fill="#F7F7F2" stroke="#17191B" />
          <text x="36" y="70" fill="#737775" fontSize="9" fontFamily="IBM Plex Mono, monospace">GRAPHEME</text>
          <text x="36" y="96" fill="#17191B" fontSize="13" fontFamily="Instrument Sans, sans-serif">សំឡេង</text>
          <line x1="120" y1="89" x2="152" y2="89" stroke={cobalt} strokeWidth="1.25" />
          <path
            d="M 156 112 C 180 44, 212 44, 236 92 C 258 134, 290 128, 326 70"
            stroke={cobalt}
            strokeWidth="1.75"
          />
          <line x1="156" y1="90" x2="332" y2="90" stroke="#DCDDD5" strokeDasharray="3 3" />
          <text x="160" y="144" fill="#737775" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            PROSODY &amp; DURATION CONTOUR
          </text>
        </svg>
      );
  }
}
