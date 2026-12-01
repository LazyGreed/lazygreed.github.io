import type { FieldNote } from '../types/portfolio';

export const recentNotes: FieldNote[] = [
  {
    "slug": "ftc-struct-geometry-first-document-ocr",
    "index": "N-05",
    "title": "FTC-Struct: what should a document model actually learn?",
    "category": "Language Technology / Vision",
    "statusNote": "Research draft · Dec 2026",
    "summary": "A lightweight layout model clears its upstream control on held-out pages; table and reading-order experiments reveal where fewer learned parameters are not enough.",
    "relatedProjectSlugs": [
      "ftc-struct",
      "fintech-ocr",
      "ocr-foundry"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "FTC-Struct is a geometry-first research program, not a production release. The question is where learning pays for itself: page regions, table cells, or reading sequence. Each component receives a separate parameter budget, baseline and verdict."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "held-out-layout",
        "text": "A layout result beyond model selection"
      },
      {
        "type": "paragraph",
        "text": "The 0.61M-parameter full-coverage layout arm trained on 69,375 pages. Development mAP was 0.5504 vs 0.3276 for the upstream control. To separate model selection from evaluation, a 500-page sample was frozen from untouched DocLayNet test pages before scoring."
      },
      {
        "type": "table",
        "caption": "Frozen same-dataset-family test sample; 95% bootstrap intervals.",
        "headers": [
          "Model",
          "mAP",
          "95% CI"
        ],
        "rows": [
          [
            "FTC-Layout (0.61M)",
            "0.5316",
            "0.4987–0.5620"
          ],
          [
            "PP-DocLayout_plus-L",
            "0.2899",
            "0.2729–0.3218"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The test difference is 24.17 percentage points. Matched idle end-to-end CPU timing at three threads was 16.5 vs 422.4 ms/page. This is not domain generalization or evidence against the deployed 11-class fine-tune."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "negative-results",
        "text": "Two hypotheses that did not survive"
      },
      {
        "type": "table",
        "caption": "Each metric has its own split and interpretation.",
        "headers": [
          "Workstream",
          "Measured comparison",
          "Verdict"
        ],
        "rows": [
          [
            "Table (TEDS-Struct)",
            "0.6736 vs 0.8194",
            "Target falsified"
          ],
          [
            "Reading order",
            "Learned 0.9544 vs XY-cut 1.0000",
            "Not supported; oracle direction"
          ],
          [
            "Layout (held-out mAP)",
            "0.5316 vs 0.2899",
            "Supported on this sample"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The table gap persists despite parameter headroom: the column-axis formulation is the identified bottleneck. The direction-aware XY-cut control assumes an oracle direction cue; it is a diagnostic ceiling, not an automatic production solution."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "methodology",
        "text": "Why the evaluation changed"
      },
      {
        "type": "list",
        "items": [
          "Freeze document-level splits and check leakage.",
          "Resolve reconstruction settings identically for evaluation and ablation.",
          "Match timing boundaries and idle CPU thread counts.",
          "Report untouched evaluation separately from model selection.",
          "Preserve negative findings and distinguish loadable ONNX artifacts from service integration."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "next-steps",
        "text": "What remains open"
      },
      {
        "type": "paragraph",
        "text": "Proposal recall remains a weakness. Evaluate real-document OOD behavior and a fair deployed-model control, improve table column modeling and obtain direction without oracle input. ONNX export passed parity, but no checkpoint is promoted or wired into the service."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Source: FinTech OCR FTC-Struct draft research review, updated 1 December 2026. Source and underlying artifacts are access-restricted; these are reported values, not independently reproduced here."
      },
      {
        "id": "2",
        "text": "DocLayNet: https://github.com/DS4SD/DocLayNet. The layout control is the upstream 20-class PP-DocLayout_plus-L export, not the deployed fine-tune."
      }
    ]
  },
  {
    "slug": "measuring-agent-coordination-overhead",
    "index": "N-06",
    "title": "Measuring the cost of agent coordination",
    "category": "Agent Systems",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "Measure accepted outcomes, evidence and coordination cost—not agent count.",
    "relatedProjectSlugs": [
      "quintet",
      "murmur",
      "albert"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Delegation has a cost: instructions, tool calls, context transfer, verification and recovery. A workflow useful for a large change may be inefficient for a one-file fix."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "measure",
        "text": "What to measure"
      },
      {
        "type": "list",
        "items": [
          "Accepted tasks under identical criteria.",
          "Coordinator-facing turns and tool calls.",
          "Context or instruction bytes and time to verified outcome.",
          "Unverified claims, recovery attempts and ownership conflicts."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "compare",
        "text": "Fair comparisons"
      },
      {
        "type": "paragraph",
        "text": "Hold tasks, models, harness access and verification constant. Separate single-stream from multi-stream tasks. Quintet's public native profiles and selectable workflows establish implementation scope, not workflow superiority."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Quintet public source and installation guide: https://github.com/LazyGreed/quintet."
      }
    ]
  },
  {
    "slug": "controls-before-model-capacity",
    "index": "N-07",
    "title": "Controls before model capacity",
    "category": "Machine Learning / Memory",
    "statusNote": "Research note · Dec 2026",
    "summary": "Compare exact controls, matched compute and held-out language baselines before scaling a learned mechanism.",
    "relatedProjectSlugs": [
      "eidavyr",
      "pmm",
      "khmer-decision-lab"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Parameter efficiency cannot be evaluated without a strong non-learned control. If an exact ledger or a statistical model reaches the same endpoint, more parameters do not establish the claimed mechanism."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "gates",
        "text": "Gates before scaling"
      },
      {
        "type": "list",
        "items": [
          "Verify operator correctness, serialization and reversibility.",
          "Run a matched exact or statistical control.",
          "Distinguish development-only fits from untouched transfer.",
          "Advance only when evidence discriminates competing explanations."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "negative",
        "text": "Negative results narrow the question"
      },
      {
        "type": "paragraph",
        "text": "Eidavyr's reported development-only late-binding pilot did not beat an exact ledger; a bounded byte decoder trailed its matched n-gram control. These observations guide the next experiment, not broad language capability claims."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Eidavyr research status and validation record, December 2026 (access restricted)."
      }
    ]
  },
  {
    "slug": "synthetic-ocr-data-and-provenance",
    "index": "N-08",
    "title": "Synthetic OCR data should be traceable",
    "category": "Language Technology / Vision",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "Preserve text and font provenance, separate corpus splits, and benchmark against real documents rather than only generated images.",
    "relatedProjectSlugs": [
      "ocr-foundry",
      "fintech-ocr",
      "ftc-struct"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Synthetic OCR data is valuable because text, rendering and corruption can be controlled. Clean synthetic success does not guarantee real-document accuracy."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "renderer",
        "text": "Control the renderer"
      },
      {
        "type": "paragraph",
        "text": "OCR Foundry documents mixed Khmer–English rendering, variable and bucketed heights, configurable effects and 28 augmentation methods, with an opt-in multilingual whole-line path."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "Keep generation and evaluation separate"
      },
      {
        "type": "list",
        "items": [
          "Split text and documents before generation.",
          "Record rendering settings, fonts, normalization and seeds.",
          "Compare clean, degraded and real-document strata separately.",
          "Keep a frozen real-document benchmark independent of generator tuning."
        ]
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "OCR Foundry source: https://github.com/0x1d1e/ocr-foundry."
      }
    ]
  },
  {
    "slug": "ocr-from-model-to-review",
    "index": "N-09",
    "title": "From model accuracy to a usable OCR workflow",
    "category": "Applied ML / Document Workflows",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "A recognizer score cannot tell whether a user can finish a document. Track review, export and recovery separately.",
    "relatedProjectSlugs": [
      "khmerocr-portal",
      "fintech-ocr",
      "ai-portal"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Character error rate measures transcription error. Completing a document also requires detection, layout, recognition, correction and export."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "contracts",
        "text": "Make output inspectable"
      },
      {
        "type": "paragraph",
        "text": "Represent text regions and structured output explicitly so users can inspect and correct results. Keep asynchronous job state and failures visible."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "quality",
        "text": "Measure the complete path"
      },
      {
        "type": "list",
        "items": [
          "Model quality: script-specific error and layout/table metrics.",
          "Service quality: completion, latency and failure classification.",
          "Review quality: correction and export preserve the intended document.",
          "Accessibility: keyboard access, legibility and recoverable errors."
        ]
      },
      {
        "type": "paragraph",
        "text": "KhmerOCR Portal provides the browser-facing review flow; inference belongs to the backend. Implemented components and deployed features are distinct."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "KhmerOCR Portal README and existing portfolio case study (access-restricted source)."
      }
    ]
  }
];
