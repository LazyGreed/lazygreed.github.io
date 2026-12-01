import { Project } from '../types/portfolio';
import { projectFlows } from '../data/projectFlows';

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
          <text x="56" y="66" fill="#17191B" fontSize="14.5" fontFamily="Instrument Sans, sans-serif">
            អក្សរខ្មែរ · Document Line 01
          </text>
          <text x="288" y="56" fill={cobalt} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            detector.onnx
          </text>

          {/* Stacked Khmer glyph envelope illustration */}
          <rect x="48" y="96" width="318" height="58" stroke={accent} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="48" y1="114" x2="366" y2="114" stroke="#DCDDD5" strokeWidth="1" strokeDasharray="2 3" />
          <line x1="48" y1="138" x2="366" y2="138" stroke="#DCDDD5" strokeWidth="1" strokeDasharray="2 3" />
          <text x="58" y="132" fill="#17191B" fontSize="17" fontFamily="Instrument Sans, sans-serif">
            ស្តង់ដារបច្ចេកវិទ្យា + v5/v6
          </text>
          <text x="50" y="168" fill="#656A67" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            320PX /8 CTC STRIDE · SAFETENSORS / ONNX
          </text>

          {/* Layout & table blocks */}
          <rect x="48" y="186" width="150" height="86" stroke="#DCDDD5" strokeWidth="1" />
          <rect x="214" y="186" width="152" height="86" stroke="#DCDDD5" strokeWidth="1" />
          <line x1="60" y1="210" x2="180" y2="210" stroke="#17191B" strokeOpacity="0.25" strokeWidth="4" />
          <line x1="60" y1="226" x2="165" y2="226" stroke="#17191B" strokeOpacity="0.18" strokeWidth="4" />
          <line x1="60" y1="242" x2="145" y2="242" stroke="#17191B" strokeOpacity="0.18" strokeWidth="4" />
          <text x="60" y="262" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">PP-DocLayout</text>

          <line x1="226" y1="210" x2="346" y2="210" stroke="#17191B" strokeOpacity="0.25" strokeWidth="4" />
          <line x1="226" y1="226" x2="332" y2="226" stroke="#17191B" strokeOpacity="0.18" strokeWidth="4" />
          <text x="226" y="262" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">SLANet / XY-cut</text>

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
            <text x="12" y="18" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">STAGE 01 · PP-LCNet</text>
            <text x="12" y="34" fill="#17191B" fontSize="11.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Orient &amp; DB Detect</text>

            <line x1="92" y1="44" x2="92" y2="66" stroke={cobalt} strokeWidth="1.2" />

            <rect x="0" y="66" width="184" height="44" fill="#F7F7F2" stroke={cobalt} strokeWidth="1.2" />
            <text x="12" y="84" fill={cobalt} fontSize="9" fontFamily="IBM Plex Mono, monospace">STAGE 02 · RT-DETR</text>
            <text x="12" y="100" fill="#17191B" fontSize="11.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">PP-DocLayout &amp; Tables</text>

            <line x1="92" y1="110" x2="92" y2="132" stroke={cobalt} strokeWidth="1.2" />

            <rect x="0" y="132" width="184" height="44" fill="#F7F7F2" stroke="#DCDDD5" />
            <text x="12" y="150" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">STAGE 03 · v1-v6 CTC</text>
            <text x="12" y="166" fill="#17191B" fontSize="11.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">core.OCR / OnnxOCR</text>

            <line x1="92" y1="176" x2="92" y2="198" stroke={cobalt} strokeWidth="1.2" />

            <rect x="0" y="198" width="184" height="44" fill="#F7F7F2" stroke="#DCDDD5" />
            <text x="12" y="216" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">STAGE 04 · STRUCTURE</text>
            <text x="12" y="232" fill="#17191B" fontSize="11.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">MD / HTML / JSON AST</text>
          </g>
        </svg>
      );

    case 'ocr-foundry':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          {/* Synthetic crop block */}
          <rect x="16" y="32" width="96" height="116" fill="#F7F7F2" stroke="#17191B" strokeWidth="1.1" />
          <text x="24" y="50" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">RAQM + KH/EN</text>
          <rect x="24" y="62" width="80" height="36" fill="#EFEFE8" stroke={cobalt} strokeDasharray="3 2" />
          <text x="34" y="86" fill="#17191B" fontSize="14.5" fontFamily="Instrument Sans, sans-serif">ក្រុម + 02</text>
          <text x="24" y="116" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">12px ink guard</text>
          <text x="24" y="132" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">NFC logical GT</text>

          {/* Wire */}
          <line x1="112" y1="90" x2="130" y2="90" stroke={cobalt} strokeWidth="1.25" />

          {/* Augmentation & provenance */}
          <rect x="130" y="32" width="102" height="116" fill="#F7F7F2" stroke={cobalt} strokeWidth="1.25" />
          <text x="138" y="50" fill={cobalt} fontSize="8" fontFamily="IBM Plex Mono, monospace">28 AUGMENTS</text>
          <line x1="138" y1="58" x2="224" y2="58" stroke="#DCDDD5" />
          <text x="138" y="78" fill="#17191B" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Khmr:0.75 Latn:0.9</text>
          <text x="138" y="96" fill="#17191B" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">khocr-gen-core</text>
          <text x="138" y="114" fill="#17191B" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">LMDB + raw PNG</text>
          <text x="138" y="132" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">provenance.jsonl</text>

          {/* Wire */}
          <line x1="232" y1="90" x2="250" y2="90" stroke={cobalt} strokeWidth="1.25" />

          {/* Offline eval */}
          <rect x="250" y="32" width="94" height="116" fill="#F7F7F2" stroke="#17191B" strokeWidth="1.1" />
          <text x="258" y="50" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">EVAL v0.2.1</text>
          <rect x="258" y="66" width="78" height="22" fill="#EFEFE8" stroke="#DCDDD5" />
          <text x="264" y="81" fill="#17191B" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">real_doc_v1</text>
          <rect x="258" y="98" width="78" height="22" fill="#F7F7F2" stroke={accent} />
          <text x="264" y="113" fill={cobalt} fontSize="8.5" fontFamily="IBM Plex Mono, monospace">103 lines</text>
          <text x="258" y="136" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">stdlib scorer</text>
        </svg>
      );

    case 'murmur':
      return (
        <svg viewBox="0 0 420 220" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          {/* Debugger node */}
          <rect x="18" y="36" width="128" height="122" fill="#F7F7F2" stroke="#17191B" strokeWidth="1.2" />
          <text x="28" y="56" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">PI STDIN ISOLATED</text>
          <text x="28" y="76" fill="#17191B" fontSize="13.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Diagnoser</text>
          <line x1="28" y1="88" x2="136" y2="88" stroke="#DCDDD5" />
          <text x="28" y="108" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">-tools -mcp -skills</text>
          <text x="28" y="126" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">redacts &gt;=24ch lines</text>
          <text x="28" y="144" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">canary: 9f3a</text>

          {/* Bounded channel */}
          <line x1="146" y1="97" x2="274" y2="97" stroke={cobalt} strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="166" y="70" width="88" height="54" fill="#F7F7F2" stroke={cobalt} strokeWidth="1.25" />
          <text x="176" y="90" fill={cobalt} fontSize="8.5" fontFamily="IBM Plex Mono, monospace">&lt;= 2,048 B</text>
          <text x="176" y="105" fill="#17191B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">5-key JSON</text>
          <text x="176" y="118" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">fail-closed</text>

          {/* Fixer node */}
          <rect x="274" y="36" width="128" height="122" fill="#F7F7F2" stroke={accent} strokeWidth="1.2" />
          <text x="284" y="56" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">BWRAP SANDBOX</text>
          <text x="284" y="76" fill="#17191B" fontSize="13.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Fixer</text>
          <line x1="284" y1="88" x2="392" y2="88" stroke="#DCDDD5" />
          <text x="284" y="108" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">source + handoff</text>
          <text x="284" y="126" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">no network bwrap</text>
          <text x="284" y="144" fontSize="9" fill={cobalt} fontFamily="IBM Plex Mono, monospace">null: 10/12 vs 9/12</text>

          {/* Verification return path */}
          <path d="M 338 158 L 338 190 L 82 190 L 82 158" stroke="#656A67" strokeWidth="1" strokeDasharray="2 3" />
          <text x="138" y="184" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">HELD-OUT SUITE &amp; SHA-256 LOG</text>
        </svg>
      );

    case 'pmm':
      return (
        <svg viewBox="0 0 420 220" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <text x="36" y="20" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
            REMLI-KM · SSM d=320 (194,560 B) + 128x64-d RING (260,232 B)
          </text>
          {/* Stride steps */}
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
                <text x={x + 14} y="102" fill={highlight ? cobalt : '#17191B'} fontSize="11.5" fontFamily="IBM Plex Mono, monospace">
                  S_{step}
                </text>
                <text x={x + 9} y="118" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                  128ch
                </text>

                {/* Input stride arrow */}
                <line x1={x + 29} y1="168" x2={x + 29} y2="132" stroke="#656A67" strokeWidth="1" />
                <text x={x + 12} y="186" fill="#656A67" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                  c_{step}
                </text>

                {/* Read-before-write ring arc */}
                <path
                  d={`M ${x + 29} 74 C ${x + 29} 44, ${x + 56} 44, ${x + 56} 74`}
                  stroke={highlight ? cobalt : '#DCDDD5'}
                  strokeWidth="1.2"
                />
                <text x={x + 8} y="39" fill={highlight ? cobalt : '#656A67'} fontSize="8" fontFamily="IBM Plex Mono, monospace">
                  {step === 0 ? 'read0' : 'rd->wr'}
                </text>

                {/* Horizontal SSM recurrence */}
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
          <rect x="16" y="60" width="88" height="52" fill="#F7F7F2" stroke="#17191B" />
          <text x="26" y="82" fill="#17191B" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">Albert</text>
          <text x="26" y="98" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Coordinator</text>

          <line x1="104" y1="86" x2="134" y2="50" stroke={cobalt} strokeWidth="1.2" />
          <line x1="104" y1="86" x2="134" y2="124" stroke="#656A67" strokeWidth="1.2" />

          <rect x="134" y="24" width="96" height="48" fill="#F7F7F2" stroke={cobalt} />
          <text x="144" y="44" fill={cobalt} fontSize="10" fontFamily="IBM Plex Mono, monospace">Nora / Vera</text>
          <text x="144" y="60" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Read-only</text>

          <rect x="134" y="102" width="96" height="48" fill="#F7F7F2" stroke="#17191B" />
          <text x="144" y="122" fill="#17191B" fontSize="10" fontFamily="IBM Plex Mono, monospace">Felix</text>
          <text x="144" y="138" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">Single writer</text>

          <line x1="230" y1="48" x2="258" y2="86" stroke={cobalt} strokeWidth="1.2" />
          <line x1="230" y1="126" x2="258" y2="86" stroke="#656A67" strokeWidth="1.2" />

          <rect x="258" y="60" width="86" height="52" fill="#F7F7F2" stroke="#17191B" />
          <text x="268" y="82" fill="#17191B" fontSize="11" fontFamily="IBM Plex Mono, monospace">Iris</text>
          <text x="268" y="98" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">E2E / Smoke</text>
        </svg>
      );

    case 'kanade':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <rect x="24" y="20" width="312" height="140" fill="#F7F7F2" stroke="#DCDDD5" />
          <text x="36" y="36" fill="#656A67" fontSize="8" fontFamily="IBM Plex Mono, monospace">
            WAYLAND LAYER-SHELL · VULKAN / WGSL (DAMAGE-ONLY)
          </text>

          {/* Top-center morphing Island */}
          <rect x="74" y="46" width="212" height="32" rx="16" fill="#EFEFE8" stroke={cobalt} strokeWidth="1.3" />
          <text x="90" y="66" fill="#17191B" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            ISLAND: Rest | Split | Peek | Exp
          </text>

          {/* Lower subsystem cards */}
          <rect x="36" y="92" width="90" height="54" fill="#F7F7F2" stroke="#17191B" />
          <text x="44" y="110" fill={cobalt} fontSize="8.5" fontFamily="IBM Plex Mono, monospace">20 SURFACES</text>
          <text x="44" y="128" fill="#17191B" fontSize="9.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">Media &amp; Dock</text>

          <rect x="135" y="92" width="90" height="54" fill="#F7F7F2" stroke={cobalt} />
          <text x="143" y="110" fill={cobalt} fontSize="8.5" fontFamily="IBM Plex Mono, monospace">IPC SOCKETS</text>
          <text x="143" y="128" fill="#17191B" fontSize="9.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">niri / Umbriel</text>

          <rect x="234" y="92" width="90" height="54" fill="#F7F7F2" stroke="#17191B" />
          <text x="242" y="110" fill="#656A67" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">crates/lock</text>
          <text x="242" y="128" fill="#17191B" fontSize="9.5" fontFamily="Instrument Sans, sans-serif" fontWeight="600">PAM + SDDM</text>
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
          <text x="218" y="66" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">CODE-SWITCHING</text>
          <text x="218" y="92" fill="#17191B" fontSize="13" fontFamily="Instrument Sans, sans-serif">ភាសា + model</text>
          <text x="218" y="118" fill={cobalt} fontSize="9.5" fontFamily="IBM Plex Mono, monospace">KH / EN LATTICE</text>
        </svg>
      );

    case 'khmer-tts':
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <rect x="24" y="46" width="96" height="86" fill="#F7F7F2" stroke="#17191B" />
          <text x="36" y="70" fill="#656A67" fontSize="9" fontFamily="IBM Plex Mono, monospace">GRAPHEME</text>
          <text x="36" y="96" fill="#17191B" fontSize="13" fontFamily="Instrument Sans, sans-serif">សំឡេង</text>
          <line x1="120" y1="89" x2="152" y2="89" stroke={cobalt} strokeWidth="1.25" />
          <path
            d="M 156 112 C 180 44, 212 44, 236 92 C 258 134, 290 128, 326 70"
            stroke={cobalt}
            strokeWidth="1.75"
          />
          <line x1="156" y1="90" x2="332" y2="90" stroke="#DCDDD5" strokeDasharray="3 3" />
          <text x="160" y="144" fill="#656A67" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            PROSODY &amp; DURATION CONTOUR
          </text>
        </svg>
      );
    default: {
      const nodes = projectFlows[type];
      return (
        <svg viewBox="0 0 360 180" className={`w-full h-auto ${className}`} fill="none" aria-hidden="true">
          <text x="20" y="26" fill="#656A67" fontSize="10" fontFamily="IBM Plex Mono, monospace">CONCEPTUAL SYSTEM / 03 MODULES</text>
          <path d="M 20 42 H 340 M 20 144 H 340" stroke="#DCDDD5" strokeDasharray="3 4" />
          {nodes.map((node, i) => {
            const x = 20 + 113 * i;
            return (
              <g key={node.id}>
                {i > 0 && <path d={`M ${x - 19} 91 H ${x - 3}`} stroke={cobalt} strokeWidth="1.5" />}
                <rect x={x} y="61" width="94" height="61" fill="#F7F7F2" stroke={i === 1 || isActive ? cobalt : accent} />
                <text x={x + 8} y="81" fill="#656A67" fontSize="10" fontFamily="IBM Plex Mono, monospace">0{i + 1}</text>
                <text x={x + 8} y="100" fill="#17191B" fontSize="13" fontWeight="600" fontFamily="Instrument Sans, sans-serif">{node.label.split(' · ')[1]}</text>
                <circle cx={x + 94} cy="91" r="2.5" fill={cobalt} />
              </g>
            );
          })}
          <text x="20" y="162" fill="#656A67" fontSize="10" fontFamily="IBM Plex Mono, monospace">SCHEMATIC · NOT A RUNTIME TRACE</text>
        </svg>
      );
    }
  }
}
