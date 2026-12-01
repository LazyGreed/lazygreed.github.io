import type { FieldNote } from '../types/portfolio';
import { recentNotes } from './recentNotes';
import { researchNotes } from './researchNotes';

const foundationalNotes: FieldNote[] = [
  {
    "slug": "designing-efficient-khmer-ocr-architectures",
    "index": "N-01",
    "title": "Designing efficient Khmer OCR architectures",
    "category": "Language Technology / Vision",
    "statusNote": "Technical note · Dec 2026",
    "summary": "How script geometry, the CTC time axis, and the inference budget determine the design of a Khmer–English line recognizer; a comparison of six FinTech OCR backbones.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry",
      "ftc-struct"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "An optical character recognizer does not see words or characters. It sees a raster array whose spatial arrangement must be converted into a sequence. That conversion is particularly consequential for Khmer. A visual cluster can contain a base consonant, one or more subscript consonants, dependent vowels, and upper or lower marks; the logical codepoint order is not simply a left-to-right walk through individual ink components. Khmer prose also generally does not mark every word boundary with a space. Mixing English with Khmer adds a different distribution of letter shapes, numeral forms, and baseline heights. The model must preserve fine vertical evidence without paying for unnecessarily large horizontal sequences."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "geometry-of-stacked-clusters",
        "text": "1. Preserve the evidence before recognizing it"
      },
      {
        "type": "paragraph",
        "text": "Start with the crop. A recognizer cannot recover a subscript removed by an upstream bounding box. A crop margin chosen on Latin text can clip a Khmer upper vowel or the lower consonant stack. Conversely, expanding every crop indiscriminately can admit the next line and make the target ambiguous. The relevant unit is the complete visual line, not a fixed margin in source pixels. Detect geometry, preserve aspect ratio during normalization, and track whether an error persists when the identical recognizer receives a corrected crop."
      },
      {
        "type": "diagram",
        "diagramKind": "ocr-pipeline",
        "figureNumber": "FIG. N1.1",
        "caption": "Conceptual OCR pipeline: cropping, visual representation and sequence decoding. The crop must preserve the full glyph envelope."
      },
      {
        "type": "paragraph",
        "text": "This suggests an experimental decomposition: evaluate recognition on reference crops, recognition on predicted crops, and the gap between them. Annotate clipping separately from blur, low contrast, script confusion, and sequence truncation. Comparing these conditions prevents the recognition network from being blamed for missing input. For mixed-script text, report Khmer and Latin errors as well as the pooled metric; a favorable average can conceal systematic deletion of uncommon marks."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "recognizer-design",
        "text": "2. One recognizer interface, six architectures"
      },
      {
        "type": "paragraph",
        "text": "FinTech OCR exposes six recognizers behind a shared training, evaluation, export and inference interface. The detector is a separate bundled ONNX component, not one of the numbered backbones. The alternatives change the visual mixer and decoder capacity while keeping comparable output contracts. The source reference reports the following approximate parameter counts with a small Khmer–English vocabulary; actual counts depend on configuration, vocabulary and whether training-only heads are included."
      },
      {
        "type": "table",
        "caption": "Approximate counts from the model-version documentation; not an accuracy ranking.",
        "headers": [
          "Version",
          "Backbone / input",
          "Inference footprint"
        ],
        "rows": [
          [
            "v1",
            "CNN + Transformer / gray",
            "3.8M"
          ],
          [
            "v2",
            "SVTRv2 / RGB",
            "6.7M"
          ],
          [
            "v3",
            "Modified SVTRv2 / RGB",
            "8.8M"
          ],
          [
            "v4",
            "PPLCNetV3 / gray or RGB",
            "6.2M, faithful config"
          ],
          [
            "v5",
            "PPLCNetV4 + LightSVTR / RGB",
            "0.6M / 3.0M / 15.6M"
          ],
          [
            "v6",
            "Conv-SE CTC / gray",
            "1.25M including head"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Version 6 is a compact CPU-oriented recognizer with a convolutional stem, grouped row attention, depthwise squeeze-and-excitation blocks and a CTC output. Its documented input height is 96 pixels; the default width stride is eight. The architecture emphasizes local feature extraction and a small representation instead of a large general-purpose sequence model. This is a design trade-off, not proof that v6 wins against every other backbone on hard photographs or arbitrary scripts."
      },
      {
        "type": "chart",
        "title": "Inference footprint of the recognizers",
        "caption": "Approximate documented inference counts for a small Khmer–English vocabulary. v5 variants are distinct; parameter count is not an accuracy ranking.",
        "panels": [
          {
            "title": "Parameters",
            "unit": "million parameters",
            "max": 16,
            "precision": 2,
            "rows": [
              {
                "label": "v1 · CNN-T",
                "value": 3.8
              },
              {
                "label": "v2 · SVTRv2",
                "value": 6.7
              },
              {
                "label": "v3 · modified SVTR",
                "value": 8.8
              },
              {
                "label": "v4 · PPLCNetV3",
                "value": 6.2
              },
              {
                "label": "v5 tiny",
                "value": 0.6
              },
              {
                "label": "v5 small",
                "value": 3
              },
              {
                "label": "v5 medium",
                "value": 15.6
              },
              {
                "label": "v6 · Conv-SE CTC",
                "value": 1.25,
                "highlight": true
              }
            ]
          }
        ],
        "figureNumber": "FIG. N01.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "sequence-budget",
        "text": "3. The time-axis constraint"
      },
      {
        "type": "math",
        "formula": "T ≈ floor(W / s);   T ≥ U + R",
        "caption": "For a CTC target of U tokens containing R adjacent repeated-token pairs, enough time steps must remain to express repetitions separated by blanks. Padding and exact layer geometry can change the realized T."
      },
      {
        "type": "paragraph",
        "text": "CTC marginalizes over alignments that collapse to the target sequence. Its output length is bounded by the time axis, so overly aggressive horizontal downsampling can make some labels impossible to align regardless of the training data. The target length must be evaluated in the chosen tokenization, not visual glyph count. Vertical resolution and horizontal sequence length are related through resizing, but need not be spent equally. With Khmer, preserving vertical distinctions is useful even when a modest horizontal stride suffices. Training should record impossible alignments and per-length error rather than hiding them in a corpus-wide CER."
      },
      {
        "type": "flow",
        "title": "From a text-line raster to a CTC transcript",
        "caption": "Conceptual architecture. Actual feature-map dimensions and decoder steps depend on the selected backbone and input width.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Line crop",
            "detail": "Preserve upper and lower glyph marks."
          },
          {
            "label": "Visual backbone",
            "detail": "Extract spatial features without losing fine ink detail."
          },
          {
            "label": "Height collapse + sequence",
            "detail": "Preserve sufficient time steps for the normalized target."
          },
          {
            "label": "CTC output",
            "detail": "Collapse repeated labels and blanks into text."
          }
        ],
        "figureNumber": "FIG. N01.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "cpu-first-constraints",
        "text": "4. Design for the target runtime"
      },
      {
        "type": "paragraph",
        "text": "A CPU-oriented deployment needs more than a small checkpoint. Convolution shape, tensor layout, padding, thread count, runtime initialization, memory allocation, vocabulary projection and the detector all contribute to end-to-end latency. A larger output vocabulary can make the final projection dominate the parameters of a compact backbone. The useful experiment holds the image geometry, decoder, vocabulary and timing boundaries constant, then compares parameter count, resident memory, single-line latency and throughput across realistic line lengths."
      },
      {
        "type": "list",
        "items": [
          "Compare reference-crop and detector-crop CER using the same normalized labels and recognizer.",
          "Stratify code-switching, stacked clusters, line length, font size and capture degradation.",
          "Measure cold start separately from steady-state inference; pin the CPU thread count and batch size.",
          "Export the selected checkpoint to ONNX and compare valid-prefix logits and decoded text before treating the artifact as equivalent."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "5. What remains a research question"
      },
      {
        "type": "paragraph",
        "text": "The most interesting improvements are not necessarily another backbone. Learned channel compression, better crop geometry and script-aware decoding each address different failure modes. A grayscale model cannot reconstruct chromatic distinctions erased by preprocessing; a language decoder cannot manufacture acoustic or visual evidence absent from the logits. Any improvement should be tested against the relevant simple control at matched compute. The companion FTC-Struct study applies the same principle at page level by separating proposals, classification, tables and reading order. No model-version table substitutes for a frozen multilingual accuracy benchmark."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "FinTech OCR model-version reference: https://github.com/LazyGreed/fintech-ocr/blob/main/docs/MODEL_VERSIONS.md (restricted repository; counts are configuration-specific)."
      },
      {
        "id": "2",
        "text": "OCR Foundry: https://github.com/0x1d1e/ocr-foundry. See the synthetic data note for evaluation separation."
      },
      {
        "id": "3",
        "text": "Graves et al., Connectionist Temporal Classification (2006): https://www.cs.toronto.edu/~graves/icml_2006.pdf."
      }
    ]
  },
  {
    "slug": "investigating-bounded-communication-between-ai-agents",
    "index": "N-02",
    "title": "Investigating bounded communication between AI agents",
    "category": "Agent Systems",
    "statusNote": "Research report · Dec 2026",
    "summary": "Murmur's byte-budgeted debugger-to-fixer experiments, why structured handoffs did not establish a repair-quality benefit, and what the null result tells us.",
    "relatedProjectSlugs": [
      "murmur",
      "quintet"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Multi-agent repair looks attractive when debugging and patching are different cognitive jobs. A debugger can investigate a large diagnostic trace while a fixer concentrates on a bounded modification. However, adding an agent also adds a call, a communication channel, and a new source of error. The useful question is not whether two agents can solve a task; a single agent may already solve it. The question is whether the additional information transferred from diagnosis increases the probability of a correct repair enough to justify its cost."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "isolation-as-clarity",
        "text": "1. Turn coordination into an experiment"
      },
      {
        "type": "paragraph",
        "text": "Murmur operationalizes the question through a controlled debugger-to-fixer boundary. The diagnoser receives a buggy module and the failing diagnostic output. The isolated fixer receives the source and, depending on the arm, a bounded handoff. It cannot independently consult the debugger's tools, raw trace or conversation. Candidate JavaScript repairs are evaluated against hidden tests in an isolated sandbox. This keeps the evaluation focused on repair quality rather than whether the debugger's narrative sounds convincing."
      },
      {
        "type": "diagram",
        "diagramKind": "agent-handoff",
        "figureNumber": "FIG. N2.1",
        "caption": "Conceptual separation between observation-heavy diagnosis and a fixer with limited information. The experimental control receives only source."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "channel",
        "text": "2. What exactly crosses the boundary?"
      },
      {
        "type": "paragraph",
        "text": "The channel budget is 2,048 UTF-8 bytes rather than a fixed number of words or provider tokens. Prose and structured messages can have different tokenization costs even at equal bytes. The structured arm uses five keys, while the English arm asks the child to write prose directly. The format provides a contract for parsing; it does not establish that the content is accurate or sufficiently informative."
      },
      {
        "type": "code",
        "language": "typescript",
        "caption": "Conceptual representation of the actual five-field channel; values still need validation.",
        "code": "type Handoff = {\n  failure_class: string;\n  locus: string;\n  evidence: string;\n  uncertainty: string;\n  constraints: string;\n};\n// Serialize, count UTF-8 bytes, validate, then deliver."
      },
      {
        "type": "paragraph",
        "text": "A blank structured arm provides the same shape without meaningful content. Comparing it with a substantive diagnosis helps distinguish the informational effect from the framing effect of receiving a message. Strict provider-native JSON schema can remove missing or malformed keys, but it does not enforce an independent byte budget. A robust runner must reject invalid payloads rather than silently truncating evidence and pretending the arms remain comparable."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "findings",
        "text": "3. The repair-quality result was null"
      },
      {
        "type": "table",
        "caption": "Retry-controlled and conditional comparisons are different experiments; do not pool these rows.",
        "headers": [
          "Condition",
          "Source only",
          "Structured",
          "Blank"
        ],
        "rows": [
          [
            "Retry-controlled resolved blocks",
            "10/12",
            "9/12",
            "10/12"
          ],
          [
            "Hard-stratum first attempt",
            "8/12",
            "7/12",
            "7/12"
          ],
          [
            "Hard-stratum source best of three",
            "10/12",
            "—",
            "—"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The repair-quality track closed on 17 November 2026 without an established ordering. In the conditional hard stratum, selected because the source-only screen had failed, the structured handoff still did not meet the preregistered improvement rule. The blank arm was not measurably worse than receiving a meaningful diagnosis under the tested settings. This is a counterexample to assuming a narrow information channel is automatically helpful. It does not demonstrate that diagnosis never helps, or that English and JSON are universally equivalent."
      },
      {
        "type": "chart",
        "title": "Resolved repair blocks by condition",
        "caption": "Reported paired study outcomes. Each denominator is 12 blocks; the two panels are separate experiments, not pooled evidence.",
        "panels": [
          {
            "title": "Retry-controlled",
            "unit": "resolved blocks out of 12",
            "max": 12,
            "precision": 0,
            "rows": [
              {
                "label": "Source only",
                "value": 10,
                "highlight": true
              },
              {
                "label": "Structured handoff",
                "value": 9
              },
              {
                "label": "Blank handoff",
                "value": 10
              }
            ]
          },
          {
            "title": "Hard-stratum first attempt",
            "unit": "resolved blocks out of 12",
            "max": 12,
            "precision": 0,
            "rows": [
              {
                "label": "Source only",
                "value": 8,
                "highlight": true
              },
              {
                "label": "Structured handoff",
                "value": 7
              },
              {
                "label": "Blank handoff",
                "value": 7
              }
            ]
          }
        ],
        "figureNumber": "FIG. N02.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "overhead",
        "text": "4. The distinction between valid messages and useful messages"
      },
      {
        "type": "paragraph",
        "text": "The 18 November prompt-accounting ladder separated authored debugger-prompt overhead from repair quality. Across 12 task-repetition blocks the strict first-attempt outcomes were 9/12 for minimal, 7/12 for schema, 7/12 for extended and 4/12 for constrained. The provider-constrained arm removed invalid-schema failures but still produced an over-budget message of 2,668 bytes. None of these observations establishes a repair-quality ordering. They reveal that interface enforcement, channel compliance, inference cost and task success are different endpoints."
      },
      {
        "type": "paragraph",
        "text": "A useful reporting design therefore accounts for the extra diagnoser call even if the handoff is rejected, records retries and provider failures separately, and retains paired per-task outcomes. A handoff that fixes the one failure a source-only fixer consistently misses can be more valuable than one that repeats a source-only success, but this needs a paired comparison and a predefined success rule. Small selected strata are particularly sensitive to sampling variation."
      },
      {
        "type": "chart",
        "title": "Prompt-accounting ladder",
        "caption": "Strict first-attempt outcomes on the 18 November ladder; no established repair-quality ordering.",
        "panels": [
          {
            "title": "Four authored prompt variants",
            "unit": "resolved blocks out of 12",
            "max": 12,
            "precision": 0,
            "rows": [
              {
                "label": "Minimal",
                "value": 9,
                "highlight": true
              },
              {
                "label": "Schema",
                "value": 7
              },
              {
                "label": "Extended",
                "value": 7
              },
              {
                "label": "Constrained",
                "value": 4
              }
            ]
          }
        ],
        "figureNumber": "FIG. N02.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "next",
        "text": "5. Where the hypothesis could still be useful"
      },
      {
        "type": "paragraph",
        "text": "Clean, single-module fixtures may not make the missing diagnostic information binding. Long noisy traces, cross-file failures, and costly tool access could produce a different information bottleneck. A future experiment could hold the fixer and call budget constant while comparing a raw evidence excerpt, a structured diagnosis, source alone and an equal-budget direct alternative. Score against hidden tests and include time-to-correct-patch, retry policy and per-case harm. Such a design asks where communication is necessary, not how to rescue an unsuccessful format."
      },
      {
        "type": "paragraph",
        "text": "For Quintet, the engineering implication is modest but important: transfer only decision-relevant evidence, avoid assuming delegation improves quality, and require an independent check of the resulting code. The orchestration system and the handoff experiment answer related but separate questions."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Murmur README and study records: https://github.com/0x1d1e/murmur/blob/main/docs/studies.md (restricted source; reported outcomes, not a new replay)."
      },
      {
        "id": "2",
        "text": "Quintet workflow design: https://github.com/LazyGreed/quintet."
      }
    ]
  },
  {
    "slug": "experiments-in-predictive-memory",
    "index": "N-03",
    "title": "Experiments in predictive memory",
    "category": "Machine Learning / Memory",
    "statusNote": "Research report · Dec 2026",
    "summary": "Equal-byte recurrence controls, what PMM's Khmer language-model experiments measured, why explicit memory did not clear the gates, and the pivot to bounded coding edits.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "An explicit memory is only efficient if it earns the state bytes and compute it consumes. A recurrent language model already stores information in its hidden state, so comparing an augmented model against a smaller unaugmented model confounds the mechanism with capacity. PMM asks a more difficult question: given a fixed persistent-state budget, should the model spend bytes on ordinary recurrence or on a separate memory interface? The earlier track evaluates Khmer UTF-8 byte prediction under controlled recurrence distances. The current track applies small-model research to bounded, independently checked code edits."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "surprise-driven-updates",
        "text": "1. Prediction error is a candidate signal, not a guarantee"
      },
      {
        "type": "paragraph",
        "text": "Prediction-residual gating is a plausible way to decide when memory should change. Familiar input might require little persistent storage, while a surprising observation could introduce a useful new association. Yet noise can also be surprising, and redundant facts can still be important for later queries. A learned policy must therefore be compared with recency, random selection, and equal-byte recurrent state. It is not enough to show that the gate changes when the input changes."
      },
      {
        "type": "math",
        "formula": "e_t = x_t − f(h_{t−1});   g_t = σ(W[x_t; e_t; h_{t−1}])",
        "caption": "Illustrative residual-gated update, not a claim that this exact equation is PMM's adopted architecture."
      },
      {
        "type": "diagram",
        "diagramKind": "memory-recurrence",
        "figureNumber": "FIG. N3.1",
        "caption": "Conceptual recurrent read/write feedback. A persistent memory should be evaluated against a same-budget recurrence without the added memory interface."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "method",
        "text": "2. What bits per byte measures"
      },
      {
        "type": "paragraph",
        "text": "Teacher-forced byte prediction evaluates the probability assigned to the observed next byte while the model consumes the correct prior stream. Bits per byte is the negative base-two log probability averaged over target bytes. It allows comparison across token representations if probabilities, target normalization and the denominator are defined consistently. It does not directly measure free-running generation, factual retrieval on a novel query, or whether a code edit passes a test."
      },
      {
        "type": "math",
        "formula": "bpb = −(1/N) Σ log₂ p(b_t | b_<t)",
        "caption": "N is the number of scored reference bytes under the fixed normalization and evaluation policy."
      },
      {
        "type": "paragraph",
        "text": "PMM stratifies byte prediction by recurrence distance, so beyond-512 measurements have a narrower meaning than the complete test score. This matters when a memory module improves positions selected for a repeated pattern but changes the model's behavior elsewhere. The comparison should include both the selected stratum and the full distribution. Budget means training exposure as well as parameters, inference state and computational cost."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "results",
        "text": "3. The measured Khmer backbone comparison"
      },
      {
        "type": "table",
        "caption": "Three-seed teacher-forced test means at approximately eight passes; lower is better.",
        "headers": [
          "Backbone",
          "Training bytes",
          "Overall bpb",
          "Beyond 512"
        ],
        "rows": [
          [
            "GRU",
            "679.5M",
            "0.8399",
            "0.8051"
          ],
          [
            "Selective SSM",
            "680.4M",
            "0.7584",
            "0.7264"
          ],
          [
            "Transformer",
            "681.2M",
            "0.8501",
            "0.8085"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The selective SSM leads these particular backbone runs at matched exposure. That result establishes an ordering in this regime, not general SSM superiority. For the explicit-memory hypothesis the control is stricter: one-pass memory GRU scored 0.9611 beyond 512 against 1.0506 for the windowed GRU, but it trailed the wide GRU's 0.8865. The apparent benefit disappears when the comparator gets a larger recurrent state."
      },
      {
        "type": "table",
        "caption": "Separate memory-gate outcomes from the project record.",
        "headers": [
          "Contrast",
          "Outcome"
        ],
        "rows": [
          [
            "Memory vs windowed GRU",
            "0.9611 vs 1.0506 bpb"
          ],
          [
            "Memory vs wide GRU",
            "0.9611 vs 0.8865 bpb"
          ],
          [
            "Pooled read vs equal-byte SSM",
            "0.82464 vs 0.82283; 0/3 seeds pass"
          ],
          [
            "Gated copy channel",
            "0.00520 bpb short of locked margin; selected positions only"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The copy-channel observation is restricted to recurrence-selected positions, which cover 4.90% of the test bytes. Whole-test scoring and false-copy rate remain pending in the source summary. An improvement on such a slice is useful diagnostic evidence, but it cannot be turned into a general recall or capability claim."
      },
      {
        "type": "chart",
        "title": "Matched-exposure Khmer language-model performance",
        "caption": "Three-seed teacher-forced test means at about eight data passes. Lower bits per byte is better; these are not free-running generation scores.",
        "panels": [
          {
            "title": "Overall test",
            "unit": "bits per byte",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "GRU",
                "value": 0.8399
              },
              {
                "label": "Selective SSM",
                "value": 0.7584,
                "highlight": true
              },
              {
                "label": "Transformer",
                "value": 0.8501
              }
            ]
          },
          {
            "title": "Beyond 512",
            "unit": "bits per byte",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "GRU",
                "value": 0.8051
              },
              {
                "label": "Selective SSM",
                "value": 0.7264,
                "highlight": true
              },
              {
                "label": "Transformer",
                "value": 0.8085
              }
            ]
          }
        ],
        "figureNumber": "FIG. N03.2"
      },
      {
        "type": "chart",
        "title": "Explicit memory against stronger controls",
        "caption": "The memory GRU looks useful against a windowed GRU but loses to a wider recurrent control. These one-pass values are separate from the eight-pass comparison.",
        "panels": [
          {
            "title": "Beyond 512, one pass",
            "unit": "bits per byte",
            "max": 1.2,
            "precision": 4,
            "rows": [
              {
                "label": "Windowed GRU",
                "value": 1.0506
              },
              {
                "label": "Memory GRU",
                "value": 0.9611,
                "highlight": true
              },
              {
                "label": "Wide GRU",
                "value": 0.8865
              }
            ]
          }
        ],
        "figureNumber": "FIG. N03.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "pivot",
        "text": "4. From language prediction to bounded code repair"
      },
      {
        "type": "paragraph",
        "text": "The active PMM track now targets a locally runnable English coding model that selects and performs bounded edits and is checked independently. Code repair is appealing because there is an executable success criterion rather than a purely subjective generation score. It also exposes a strong control: a deterministic enumerator may solve mechanical edits without a learned model. The goal is to improve on what the enumerator already achieves, not to celebrate a neural system reproducing its behavior at greater cost."
      },
      {
        "type": "paragraph",
        "text": "The next meaningful experiment needs an objective that cannot be satisfied by the exact baseline or short-context shortcut. A controlled-gap retrieval instrument can separate information acquisition, storage, retrieval and the final action; a downstream code-edit task can then test whether the representation actually helps. Freeze the evaluation before changing the model, count all acquisition and inference work, and carry forward failures as constraints on the next design."
      },
      {
        "type": "flow",
        "title": "A coding experiment with an executable endpoint",
        "caption": "Conceptual next instrument; not an executed experiment or a capability claim.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Controlled task",
            "detail": "Define the missing information and permitted inputs."
          },
          {
            "label": "Candidate edit",
            "detail": "Compare learned selection with exact enumeration."
          },
          {
            "label": "Independent check",
            "detail": "Run hidden tests and charge all work."
          },
          {
            "label": "Decision",
            "detail": "Advance only if the learned arm earns its cost."
          }
        ],
        "figureNumber": "FIG. N03.4"
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "PMM repository README and results ledger: https://github.com/0x1d1e/pmm/blob/main/docs/RESULTS.md (restricted)."
      },
      {
        "id": "2",
        "text": "Coding-track decision: https://github.com/0x1d1e/pmm/blob/main/docs/CODE_PIVOT.md (restricted)."
      }
    ]
  },
  {
    "slug": "language-technologies-for-underrepresented-scripts",
    "index": "N-04",
    "title": "Building language technologies for underrepresented languages",
    "category": "Language Technology",
    "statusNote": "Technical note · Dec 2026",
    "summary": "A shared evaluation and representation problem across Khmer OCR, speech recognition and speech synthesis, including the current experimental limitations of ASR and TTS.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "khmer-asr",
      "khmer-tts"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Building Khmer OCR, automatic speech recognition and text-to-speech together makes their shared failure modes visible. All three map between a signal and a linguistic representation, but they require different kinds of invariance. OCR needs visual consistency across fonts and captures; ASR needs acoustic consistency across speakers and environments; TTS needs pronunciation, duration and prosody. In a low-resource language, the data and representation contracts become disproportionately important because a model cannot easily learn every annotation inconsistency away through scale."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "shared-structural-bottlenecks",
        "text": "1. A shared text interface"
      },
      {
        "type": "diagram",
        "diagramKind": "script-complexity",
        "figureNumber": "FIG. N4.1",
        "caption": "Conceptual shared text interface across visual recognition, speech recognition and speech synthesis."
      },
      {
        "type": "paragraph",
        "text": "The text layer should distinguish raw source text, normalization used for training targets, orthographic clusters and optional word segmentation. Khmer combines marks around base consonants; spaces are not a reliable universal word delimiter. Latin names and numerals often occur inside Khmer documents or utterances. A normalizer must preserve meaningful distinctions, and a benchmark should pin its normalization version. Changing the reference transformation changes the metric even if the model's output is identical."
      },
      {
        "type": "list",
        "items": [
          "OCR: preserve logical text labels independently of glyph shaping and line-box geometry.",
          "ASR: compare codepoint and cluster errors under a consistent normalized target; report code-switching separately.",
          "TTS: retain pronunciation, punctuation pauses, number expansion and word boundaries in the front end rather than treating all codepoints as interchangeable audio steps."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "asr",
        "text": "2. Recognition: choose a model from evidence, not fashion"
      },
      {
        "type": "paragraph",
        "text": "The current Khmer ASR repository implements a Phase 0 walking skeleton under its V2 specification. The pipeline can train CTC or joint CTC plus RNN-T heads, export ONNX graphs, and measure CPU inference behavior with random-init candidates. It supports codepoint, cluster, codepoint-BPE and cluster-BPE tokenization. A synthetic latency result can validate implementation feasibility but cannot establish real-speech recognition quality. The project explicitly describes Zipformer as a lead hypothesis rather than a final selection."
      },
      {
        "type": "paragraph",
        "text": "A separate reported Whisper medium LoRA experiment on Khmer FLEURS obtained strict codepoint CER of 0.592045. That result is not considered usable and is not a passed Gate 1. The Whisper large-v3 zero-shot run produced a collapsed decode, so treating it as a reliable accuracy baseline would be misleading. Before a compact custom model is compared, fix audio segmentation, reference normalization and speaker or source splits. Then compare the encoder and tokenization arms on the same evaluation set."
      },
      {
        "type": "flow",
        "title": "Compare tokenizations under one recognition contract",
        "caption": "Conceptual ASR V2 evaluation design. No tokenizer or encoder wins by definition.",
        "layout": "branch",
        "steps": [
          {
            "label": "Normalized reference",
            "detail": "Shared text policy and acoustic input"
          },
          {
            "label": "Codepoint",
            "detail": "Direct Unicode sequence; count its token rate."
          },
          {
            "label": "Cluster",
            "detail": "Group orthographic units; compare alignment."
          },
          {
            "label": "BPE variants",
            "detail": "Fit only on admitted training text."
          }
        ],
        "figureNumber": "FIG. N04.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "tts",
        "text": "3. Synthesis: isolate the acoustic bottleneck"
      },
      {
        "type": "paragraph",
        "text": "The Khmer TTS skeleton is not a speaking model. Its experimental speech path predicts acoustic representations and uses a neural vocoder. The documented word-step design reads pronunciation and orthography by cluster, contextualizes those rows, then pools them by word boundaries. CTC-derived alignment spans provide duration supervision. This separates linguistic granularity from acoustic time allocation, but the current results show that the separation alone does not solve the task."
      },
      {
        "type": "table",
        "caption": "Reported small internal listening check; one rater, not a general population estimate.",
        "headers": [
          "Arm",
          "Observation"
        ],
        "rows": [
          [
            "Cluster-step and word-step",
            "1/5 on all eight held-out items"
          ],
          [
            "15 unassisted syntheses",
            "100% character error rate"
          ],
          [
            "Real-mel vocoder copies",
            "3/5; 1.1% assisted CER"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The real-mel copies provide a useful diagnostic: when the vocoder receives real acoustic features, the outputs are considerably more intelligible in this check. That suggests investigating text-to-mel prediction and CTC supervision, but does not distinguish which one causes the failure. The project remains not release-ready. Additional speaker-match and naturalness tests require a separately designed listening protocol, not a claim based on a few appealing examples."
      },
      {
        "type": "chart",
        "title": "Intelligibility diagnostic: predicted versus real mel",
        "caption": "The reported small one-rater check used different assistance conditions; the CER bars are diagnostic, not a controlled ranking or population estimate.",
        "panels": [
          {
            "title": "Listening naturalness",
            "unit": "rating out of 5",
            "max": 5,
            "precision": 0,
            "rows": [
              {
                "label": "Cluster-step synthesis",
                "value": 1,
                "highlight": true
              },
              {
                "label": "Word-step synthesis",
                "value": 1,
                "highlight": true
              },
              {
                "label": "Real-mel vocoder copies",
                "value": 3
              }
            ]
          },
          {
            "title": "Transcription errors",
            "unit": "CER (%)",
            "max": 100,
            "precision": 1,
            "rows": [
              {
                "label": "Unassisted predicted-mel syntheses",
                "value": 100,
                "highlight": true
              },
              {
                "label": "Human-verified assisted real-mel copies",
                "value": 1.1
              }
            ]
          }
        ],
        "figureNumber": "FIG. N04.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "4. Make failure categories reusable"
      },
      {
        "type": "paragraph",
        "text": "A shared linguistic layer is useful only if its decisions can be audited across tasks. The next cross-modal benchmark should define normalization, script switching and evaluation strata before training. In OCR, separate clipping, visual ambiguity and decoding; in ASR, distinguish alignment failures and acoustic confusion; in TTS, separate pronunciation, duration and vocoder failures. A model that improves aggregate accuracy by silently deleting difficult marks has not necessarily improved linguistic fidelity. Keep raw errors and human-reviewed examples beside the scalar metrics."
      },
      {
        "type": "paragraph",
        "text": "The objective is an efficient and usable language technology stack, not merely a compact parameter count. Khmer–English mixing, deployment on commodity CPUs, and resource constraints provide the design pressure. Real evaluation should establish which architectural changes address these constraints and which merely add complexity."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Khmer ASR V2 specification: https://github.com/0x1d1e/KhmerASR/blob/main/docs/ASR_V2.md (restricted)."
      },
      {
        "id": "2",
        "text": "Khmer TTS README: https://github.com/0x1d1e/KhmerTTS (restricted)."
      },
      {
        "id": "3",
        "text": "FinTech OCR and OCR Foundry model/data documentation."
      }
    ]
  }
];

export const fieldNotes: FieldNote[] = [recentNotes[0], ...researchNotes, ...recentNotes.slice(1), ...foundationalNotes];
