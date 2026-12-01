import type { FieldNote } from '../types/portfolio';

export const recentNotes: FieldNote[] = [
  {
    "slug": "ftc-struct-geometry-first-document-ocr",
    "index": "N-05",
    "title": "FTC-Struct: what should a document model actually learn?",
    "category": "Language Technology / Vision",
    "statusNote": "Research draft · Dec 2026",
    "summary": "A geometry-first document structure program: a 0.61M-parameter layout result on held-out pages, failed table and reading-order hypotheses, controlled timing, and the evidence needed before deployment.",
    "relatedProjectSlugs": [
      "ftc-struct",
      "fintech-ocr",
      "ocr-foundry"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A document parser performs several jobs that are often bundled together: finding visual regions, assigning semantic labels, recovering table structure, and determining the order in which content should be read. These jobs have different invariances and failure modes. A bounding box, for example, is governed partly by page geometry, while the semantic difference between a paragraph and a caption may require learned visual context. Table column association is combinatorial; reading order often follows deterministic spatial conventions. FTC-Struct tests where learning is necessary, under tight parameter and CPU inference budgets, rather than replacing every incumbent component with a smaller neural network and hoping for the best."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "hypotheses",
        "text": "1. Define a separate question for each workstream"
      },
      {
        "type": "table",
        "caption": "Targets specified by the FTC-Struct research program.",
        "headers": [
          "Workstream",
          "Budget",
          "Registered comparison"
        ],
        "rows": [
          [
            "H1 · Layout",
            "≤1.2M parameters",
            "Within 2 mAP points of incumbent"
          ],
          [
            "H2 · Table",
            "≤0.8M parameters",
            "Within 1 TEDS-Struct point"
          ],
          [
            "H4 · Order",
            "≤0.25M parameters",
            "Beat XY-cut"
          ],
          [
            "H0 · Geometry",
            "Parameter-free",
            "Measure a geometric baseline"
          ],
          [
            "H5 · Audit",
            "Read-only",
            "Diagnose failure without editing weights"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The purpose of the budgets is to test an efficiency claim, not to reward unused parameters. A system that fits inside its budget and scores poorly has not passed. Conversely, an exact rule that performs better than a learned model is valuable: it avoids training and inference cost and exposes which information is actually necessary. The research keeps layout, table and order verdicts separate, so a successful layout arm cannot conceal a table failure."
      },
      {
        "type": "flow",
        "title": "Three independently graded document tasks",
        "caption": "Conceptual workstream decomposition. Layout, tables and order have distinct baselines, parameter budgets and verdicts.",
        "layout": "branch",
        "steps": [
          {
            "label": "FTC-Struct",
            "detail": "Geometry-first document parsing"
          },
          {
            "label": "Layout",
            "detail": "Propose regions, localize, classify."
          },
          {
            "label": "Table",
            "detail": "Recover row and column associations."
          },
          {
            "label": "Order",
            "detail": "Resolve spatial reading sequence."
          }
        ],
        "figureNumber": "FIG. N05.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "architecture",
        "text": "2. Proposals, localization and semantic classification"
      },
      {
        "type": "paragraph",
        "text": "The layout branch uses a page-graph representation in which geometric candidates and their relationships are inputs to the compact learned model. The fixed visual arm augments the geometry with visual features. This decomposes the detector into three measurable problems: generating candidate regions, localizing them accurately, and assigning their labels. A strong classifier cannot fix an absent proposal. Measuring only final mAP would make it difficult to determine which component deserves additional capacity."
      },
      {
        "type": "diagram",
        "diagramKind": "ocr-pipeline",
        "figureNumber": "FIG. N5.1",
        "caption": "Conceptual document OCR pipeline; layout proposals and semantic labels are upstream of region recognition and structured output."
      },
      {
        "type": "paragraph",
        "text": "The parameter-free XY-cut and rules baseline scored 0.074 mAP, while the reported geometry-only learned arm scored 0.5027. These are diagnostic comparisons: geometric information is rich, but a simple partition rule is not sufficient for the entire semantic region-labeling task. The full-coverage vision_fixed r1 layout model uses 0.61M parameters, within the 1.2M target. The initial six-shard study covered only about 21% of training pages. Expanding to all 29 shards and 69,375 pages improved the arm by about 29 points. The early interpretation that capacity was binding was withdrawn."
      },
      {
        "type": "flow",
        "title": "Where layout errors can originate",
        "caption": "Conceptual dependency path: later stages cannot recover an absent proposal.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Candidate proposals",
            "detail": "Represent page geometry and candidate regions."
          },
          {
            "label": "Localization",
            "detail": "Refine or select region boundaries."
          },
          {
            "label": "Semantic labels",
            "detail": "Use geometric and visual evidence."
          },
          {
            "label": "Structured output",
            "detail": "Pass selected labeled regions downstream."
          }
        ],
        "figureNumber": "FIG. N05.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "held-out-layout",
        "text": "3. Separate model selection from generalization"
      },
      {
        "type": "paragraph",
        "text": "The development evaluation contained 500 pages used for selection. On that set, FTC-Layout scored 0.5504 mAP against 0.3276 for the upstream PP-DocLayout_plus-L export. A development score can be a useful search objective, but it is not a fresh test of the selected configuration. The study subsequently froze a 500-page sample from 4,999 untouched DocLayNet test pages by page hash, checked disjointness against training and development, then evaluated the arms once."
      },
      {
        "type": "table",
        "caption": "Mean average precision on the frozen test sample; 95% bootstrap intervals as reported.",
        "headers": [
          "Model",
          "mAP",
          "95% CI"
        ],
        "rows": [
          [
            "FTC-Layout · 0.61M",
            "0.5316",
            "[0.4987, 0.5620]"
          ],
          [
            "PP-DocLayout_plus-L",
            "0.2899",
            "[0.2729, 0.3218]"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The absolute held-out improvement is 24.17 percentage points, with disjoint intervals. The development-to-test decrease is smaller for the compact arm (about 1.9 points versus 3.8 for the incumbent). This is evidence on an untouched sample from the same dataset family. It does not establish domain generalization to Khmer forms, photographed pages, invoices or other document populations. The incumbent is the upstream 20-class export, not the deployed 11-class fine-tune; the latter has seen training pages and is not a valid comparator on this split."
      },
      {
        "type": "chart",
        "title": "Layout mAP on the untouched test sample",
        "caption": "500 frozen DocLayNet test pages; points are reported means, whiskers are 95% bootstrap intervals. Comparator is the upstream 20-class export, not the deployed fine-tune.",
        "panels": [
          {
            "title": "Held-out test",
            "unit": "mAP (fraction)",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "FTC-Layout · 0.61M",
                "value": 0.5316,
                "highlight": true,
                "interval": [
                  0.4987,
                  0.562
                ]
              },
              {
                "label": "PP-DocLayout_plus-L",
                "value": 0.2899,
                "interval": [
                  0.2729,
                  0.3218
                ]
              }
            ]
          }
        ],
        "figureNumber": "FIG. N05.4"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "decomposition",
        "text": "4. Read the error decomposition before redesigning"
      },
      {
        "type": "table",
        "caption": "Development diagnostics isolate different stages; these values are not the held-out mAP scores.",
        "headers": [
          "Diagnostic",
          "Compact arm",
          "Incumbent"
        ],
        "rows": [
          [
            "Proposal recall @100",
            "0.782",
            "0.936"
          ],
          [
            "Median best IoU",
            "0.950",
            "0.789"
          ],
          [
            "Label accuracy",
            "0.928",
            "0.806"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "A prior explanation assigned the gap to semantic labels. The decomposition changed that conclusion. The compact arm misses many more regions at the proposal stage, while its best-matching boxes are tighter and its label accuracy is higher in the reported diagnostic. On the held-out sample the report again identifies missing regions as a bottleneck. This provides a concrete direction for improvement: examine proposal recall by class, size and geometry before widening the classifier. A model with strong conditional accuracy on surviving proposals can still miss crucial page content."
      },
      {
        "type": "chart",
        "title": "Layout failure decomposition",
        "caption": "Reported development diagnostics. The three endpoints are distinct; stronger localization and labels do not compensate for missing proposals.",
        "panels": [
          {
            "title": "Proposal recall @100",
            "unit": "fraction",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Compact arm",
                "value": 0.782,
                "highlight": true
              },
              {
                "label": "Incumbent",
                "value": 0.936
              }
            ]
          },
          {
            "title": "Median best IoU",
            "unit": "fraction",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Compact arm",
                "value": 0.95,
                "highlight": true
              },
              {
                "label": "Incumbent",
                "value": 0.789
              }
            ]
          },
          {
            "title": "Label accuracy",
            "unit": "fraction",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Compact arm",
                "value": 0.928,
                "highlight": true
              },
              {
                "label": "Incumbent",
                "value": 0.806
              }
            ]
          }
        ],
        "figureNumber": "FIG. N05.5"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "latency",
        "text": "5. Measure the entire runtime, not an attractive kernel"
      },
      {
        "type": "table",
        "caption": "Matched idle CPU, three threads, end-to-end layout timing.",
        "headers": [
          "Model",
          "ms/page"
        ],
        "rows": [
          [
            "FTC-Layout",
            "16.5"
          ],
          [
            "Upstream incumbent",
            "422.4"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The revised report compares idle runs with the same thread count, batch and timing boundaries. The reported speed ratio is approximately 25.5× at three threads; rounded timing values yield about 25.6×. An earlier incumbent measurement was taken while training ran and was withdrawn as an unfair comparison. The one-thread result is separately reported. These measurements describe the layout workstream on the benchmark host, not end-to-end document OCR including recognition, PDF processing, and tables."
      },
      {
        "type": "chart",
        "title": "Matched idle CPU layout latency",
        "caption": "Three threads, matched end-to-end layout timing boundaries. Lower is better; not complete OCR service latency.",
        "panels": [
          {
            "title": "Page layout",
            "unit": "ms/page",
            "max": 450,
            "precision": 1,
            "rows": [
              {
                "label": "FTC-Layout",
                "value": 16.5,
                "highlight": true
              },
              {
                "label": "Upstream incumbent",
                "value": 422.4
              }
            ]
          }
        ],
        "figureNumber": "FIG. N05.6"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "table",
        "text": "6. A negative table result is an architectural clue"
      },
      {
        "type": "paragraph",
        "text": "FTC-Table reached 0.6736 TEDS-Struct against 0.8194 for the incumbent on the corrected locked document split. The difference is 14.58 points, far outside the one-point tolerance. The original evaluation had two defects: image-hash rather than document-level partitioning let 165 documents straddle the split, and the scoring path could ignore its tuned reconstruction thresholds. The revised experiment groups by document identity, verifies leakage, and resolves the reconstruction configuration through the same path for evaluation, ablations, benchmarking, OOD scoring and the training development signal."
      },
      {
        "type": "paragraph",
        "text": "The submitted table model uses only 45.7K of the available 800K parameters. A 202.4K probe improves the submitted result by only 0.8 points. This suggests that simply enlarging the existing formulation is unlikely to close the gap; the column-axis representation is the identified limit in the study. The next experiment needs a stronger column-structure model and matched reconstruction controls, not an unfounded promise that a wider network will fix the error."
      },
      {
        "type": "chart",
        "title": "Table reconstruction: target not met",
        "caption": "Locked document-level test split, corrected reconstruction configuration. TEDS-Struct is a fraction; higher is better.",
        "panels": [
          {
            "title": "Table structure",
            "unit": "TEDS-Struct",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "FTC-Table",
                "value": 0.6736,
                "highlight": true
              },
              {
                "label": "Incumbent",
                "value": 0.8194
              }
            ]
          },
          {
            "title": "Parameter budget use",
            "unit": "thousand parameters",
            "max": 800,
            "precision": 1,
            "rows": [
              {
                "label": "Submitted arm",
                "value": 45.7,
                "highlight": true
              },
              {
                "label": "Larger diagnostic probe",
                "value": 202.4
              }
            ],
            "reference": {
              "value": 800,
              "label": "800K cap"
            }
          }
        ],
        "figureNumber": "FIG. N05.7"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "reading-order",
        "text": "7. Reading order: the oracle baseline matters"
      },
      {
        "type": "paragraph",
        "text": "The learned order scorer reproduces the original XY-cut rule at 0.9403. The best learned arm scores 0.9544, but XY-cut supplied with the page-direction convention reaches 1.0000 on the measured setup. That direction is an oracle input, not an automatically inferred production feature. An RTL-only twin reaches 1.0000 and a ridge readout on frozen features 0.9996, while the page-direction readout remains at chance because the cue is absent from the input. This supports a feature-support diagnosis in the read-only audit, not a weight-repair claim. An inexpensive direction estimate plus a deterministic ordering rule is a candidate to test, with explicit failure cases for mixed-direction pages."
      },
      {
        "type": "chart",
        "title": "Reading order versus the direction-aware rule",
        "caption": "The direction-aware XY-cut baseline is supplied an oracle page-direction bit. The chart does not claim that direction is inferred automatically.",
        "panels": [
          {
            "title": "Reading-order score",
            "unit": "fraction",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "Learned scorer reproducing XY-cut",
                "value": 0.9403
              },
              {
                "label": "Best learned arm",
                "value": 0.9544,
                "highlight": true
              },
              {
                "label": "XY-cut + oracle direction",
                "value": 1
              }
            ]
          }
        ],
        "figureNumber": "FIG. N05.8"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "export",
        "text": "8. The boundary between a result and a deployed system"
      },
      {
        "type": "paragraph",
        "text": "The layout checkpoint was exported to ONNX with dynamic graph dimensions. On 500 pages, the recorded parity check shows maximum absolute logit difference 4.05e−05, no detection mismatches, and mAP difference 2.4e−08. The bundle loader verifies the ONNX and sidecar digests. A package-gateway smoke check ran eight cached pages on CPU at three threads. These are useful engineering checks, but a loadable artifact is not a production replacement. No checkpoint is promoted or wired into the service in the draft research PR."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "next-steps",
        "text": "9. The next research gate"
      },
      {
        "type": "list",
        "items": [
          "Evaluate a rights-cleared, real-document OOD cohort; include Khmer–English, scanned and photographed documents.",
          "Find a fair control against the deployed taxonomy on disjoint data and keep label mappings explicit.",
          "Improve proposal coverage without sacrificing CPU latency, then ablate whether additional visual evidence helps.",
          "Redesign the column axis of table reconstruction and test against the corrected document-level split.",
          "Infer reading direction from admissible inputs and compare deterministic and learned ordering on the same mixed-direction pages."
        ]
      },
      {
        "type": "paragraph",
        "text": "FTC-Struct illustrates why a small-model program should preserve negative results. The strongest measured component is a compact layout detector under a specific dataset and timing regime. The table formulation is not ready, and the learned ordering hypothesis did not beat the direction-aware rule. The next milestone is not a global release claim; it is an independently checked deployment comparison that establishes which components deserve integration."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "FinTech OCR draft PR #88, head 14cced00b3546186a0213de2145017078b4681f3: https://github.com/LazyGreed/fintech-ocr/pull/88 (restricted; as reported on 1 December 2026)."
      },
      {
        "id": "2",
        "text": "Research protocol: https://github.com/LazyGreed/fintech-ocr/blob/14cced00b3546186a0213de2145017078b4681f3/docs/research/ftc-struct/README.md (restricted)."
      },
      {
        "id": "3",
        "text": "DocLayNet: https://github.com/DS4SD/DocLayNet. No new experiments were run for this article; external publication requires clearance."
      }
    ]
  },
  {
    "slug": "measuring-agent-coordination-overhead",
    "index": "N-06",
    "title": "Measuring the cost of agent coordination",
    "category": "Agent Systems",
    "statusNote": "Engineering research · Dec 2026",
    "summary": "Quintet's adaptive V2 and heterogeneous V3 workflow experiments, with paired replay outcomes, acceptance boundaries and the difference between tool-call reductions and real provider cost.",
    "relatedProjectSlugs": [
      "quintet",
      "murmur"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Delegation is an engineering resource, not a free multiplier. Every parallel workstream requires a defined contract, access boundaries, an ownership decision, handoff, verification and integration. For a large task, these costs can buy isolation and concurrency. For a one-file change, they can become the dominant workload. Quintet investigates how to retain independent review and revision-bound evidence without asking the coordinator to perform bookkeeping that a deterministic runtime could execute."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "architecture",
        "text": "1. Match the workflow to the shape of the task"
      },
      {
        "type": "paragraph",
        "text": "The public default workflow uses native subagents across Pi, Claude Code, Antigravity CLI and Codex. The coordinator assigns Nora to research, Felix to implementation, Vera to independent review and Iris to acceptance checks. V1 sequences named handoffs. V2 additionally models dependencies and binds verification to the landed revisions. Both retain exclusive write ownership and a separate combined check for parallel work. The coordinator does not gain permission to merge, push or deploy merely because a worker reports success."
      },
      {
        "type": "paragraph",
        "text": "The proposed adaptive V2 changes in PR #4 make the routine path smaller, batch checks for independent work, and reserve the full graph process for dependent streams. Recovery state is created on failure rather than as universal ceremony. The proposed V3 runtime in PR #5 schedules tasks from verified prerequisites, transports revision-bound handoffs, receives runtime session notifications, and reconciles interruption or stale evidence. These branches are distinct from released default behavior."
      },
      {
        "type": "flow",
        "title": "Choose the coordination path by task shape",
        "caption": "Conceptual proposed adaptive workflow structure; independent review and revision-bound checks remain necessary.",
        "layout": "branch",
        "steps": [
          {
            "label": "Task scope",
            "detail": "Define observable acceptance and ownership."
          },
          {
            "label": "Single stream",
            "detail": "Direct implementation and risk-based review."
          },
          {
            "label": "Independent streams",
            "detail": "Batch graph and ownership checks."
          },
          {
            "label": "Dependent streams",
            "detail": "Full dependency graph; recheck stale evidence."
          }
        ],
        "figureNumber": "FIG. N06.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "instrument",
        "text": "2. Count what the coordinator actually has to do"
      },
      {
        "type": "paragraph",
        "text": "A matched offline replay isolates workflow mechanics from model variability. The latest comparison uses real local Git and verification scripts with scripted inputs; the V3 fake adapter runs under Bubblewrap. Each of six scenarios is repeated three times for each of three arms, giving 54 trials. Scenarios include one stream, two independent streams, an invalidated upstream dependency, an ownership failure and retry, an interruption and resumption, and an integration failure followed by retry. The acceptance probes must pass before a reduction in protocol activity is meaningful."
      },
      {
        "type": "table",
        "caption": "Offline replay means across 18 trials per arm; these are not live-provider results.",
        "headers": [
          "Metric",
          "Original V2",
          "Improved V2",
          "Improved V3"
        ],
        "rows": [
          [
            "Accepted trials",
            "18/18",
            "18/18",
            "18/18"
          ],
          [
            "Installed rule bytes",
            "23,848",
            "17,671",
            "24,018"
          ],
          [
            "Coordinator turns",
            "3.17",
            "3.17",
            "1.67"
          ],
          [
            "Coordinator tool calls",
            "28.50",
            "25.50",
            "11.00"
          ],
          [
            "Replay wall time (s)",
            "1.14",
            "1.42",
            "5.06"
          ],
          [
            "Estimated replay USD",
            "0.04710",
            "0.04230",
            "0.05880"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "V2's improvement lowers installed rule size by 25.9% and reduces coordinator tool calls, while V3 moves more coordination into its runtime. Yet V3 has higher wall time and estimated cost in this replay. The apparent disagreement is the useful observation: fewer coordinator turns are not a sufficient proxy for total inference tokens, latency or dollars. Input tokens in V3's replay are 8,313 on average versus 3,013 for original V2, while output and cache quantities change independently. The cost values are estimates from fixture payloads and synthetic usage events."
      },
      {
        "type": "chart",
        "title": "Three-arm replay: coordination and execution costs",
        "caption": "18 accepted scripted trials per arm. Panels have distinct units; replay time and estimated dollars are not live provider measurements.",
        "panels": [
          {
            "title": "Coordinator turns",
            "unit": "mean turns",
            "max": 4,
            "precision": 2,
            "rows": [
              {
                "label": "Original V2",
                "value": 3.17
              },
              {
                "label": "Improved V2",
                "value": 3.17
              },
              {
                "label": "Improved V3",
                "value": 1.67,
                "highlight": true
              }
            ]
          },
          {
            "title": "Coordinator-facing tool calls",
            "unit": "mean calls",
            "max": 30,
            "precision": 2,
            "rows": [
              {
                "label": "Original V2",
                "value": 28.5
              },
              {
                "label": "Improved V2",
                "value": 25.5
              },
              {
                "label": "Improved V3",
                "value": 11,
                "highlight": true
              }
            ]
          },
          {
            "title": "Replay wall time",
            "unit": "seconds",
            "max": 6,
            "precision": 2,
            "rows": [
              {
                "label": "Original V2",
                "value": 1.14
              },
              {
                "label": "Improved V2",
                "value": 1.42
              },
              {
                "label": "Improved V3",
                "value": 5.06,
                "highlight": true
              }
            ]
          }
        ],
        "figureNumber": "FIG. N06.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "routine",
        "text": "3. The ceremony tax is largest on small tasks"
      },
      {
        "type": "table",
        "caption": "Routine-case coordinator-facing protocol counts.",
        "headers": [
          "Scenario",
          "Original V2",
          "Improved V2",
          "Improved V3"
        ],
        "rows": [
          [
            "Single stream: turns",
            "3",
            "3",
            "1"
          ],
          [
            "Single stream: calls",
            "9",
            "6",
            "5"
          ],
          [
            "Two independent streams: turns",
            "3",
            "3",
            "1"
          ],
          [
            "Two independent streams: calls",
            "25",
            "24",
            "9"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The direct path in V3 removes relays that are not necessary when there is little dependency uncertainty. For dependent work, however, a prior verification result can become stale after an upstream revision changes. A workflow must not trade away that invariant for a lower call count. All three arms detect the scripted stale evidence and ownership violations, report no redundant dispatches or unsupported completions in these scenarios, and satisfy the scripted acceptance probes. This establishes a bounded behavioral equivalence of the replay, not a guarantee on arbitrary live tasks."
      },
      {
        "type": "chart",
        "title": "Routine-path tool calls",
        "caption": "Offline scenario replay: identical acceptance probes; no live-model quality or billing claim.",
        "panels": [
          {
            "title": "Single stream",
            "unit": "coordinator-facing calls",
            "max": 10,
            "precision": 0,
            "rows": [
              {
                "label": "Original V2",
                "value": 9
              },
              {
                "label": "Improved V2",
                "value": 6
              },
              {
                "label": "Improved V3",
                "value": 5,
                "highlight": true
              }
            ]
          },
          {
            "title": "Two independent streams",
            "unit": "coordinator-facing calls",
            "max": 30,
            "precision": 0,
            "rows": [
              {
                "label": "Original V2",
                "value": 25
              },
              {
                "label": "Improved V2",
                "value": 24
              },
              {
                "label": "Improved V3",
                "value": 9,
                "highlight": true
              }
            ]
          }
        ],
        "figureNumber": "FIG. N06.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "next",
        "text": "4. Design the live test before making a cost claim"
      },
      {
        "type": "list",
        "items": [
          "Pair tasks by acceptance requirements, starting repository state, model and provider access; balance routine and dependent work.",
          "Record actual provider input, output and cached token counts, real billed usage, retries and wall time.",
          "Evaluate task quality independently rather than declaring success when a workflow reaches its terminal state.",
          "Separate orchestration latency from worker execution time and setup cost; test interruption recovery with an explicit expected revision."
        ]
      },
      {
        "type": "paragraph",
        "text": "The live matched three-arm comparison is still pending. A practical portfolio claim today is that the replay shows lower coordinator-facing ceremony in the new workflows under scripted scenarios, with mixed cost proxies. The decision to use a graph runtime must depend on the real task distribution. Murmur's null handoff result reinforces the same principle: the existence of an additional agent or a more formal message does not, on its own, establish useful information transfer."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Quintet public README: https://github.com/LazyGreed/quintet."
      },
      {
        "id": "2",
        "text": "Adaptive V2 review: https://github.com/LazyGreed/quintet/pull/4."
      },
      {
        "id": "3",
        "text": "V3 runtime and three-arm replay: https://github.com/LazyGreed/quintet/pull/5. Unmerged as inspected on 1 December 2026; no live provider benchmark claimed."
      }
    ]
  },
  {
    "slug": "controls-before-model-capacity",
    "index": "N-07",
    "title": "Controls before model capacity",
    "category": "Machine Learning / Memory",
    "statusNote": "Research note · Dec 2026",
    "summary": "Eidavyr's operator, late-binding and English byte-decoder instruments illustrate why exact baselines, acquisition rights and held-out evidence must precede scaling.",
    "relatedProjectSlugs": [
      "eidavyr",
      "pmm",
      "khmer-decision-lab"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "When a small learned model successfully reproduces a synthetic behavior, it is tempting to interpret the fit as evidence for a new mechanism. But there are at least three explanations: the mechanism has learned a useful generalization, the evaluation is saturated by an existing simple algorithm, or the task can be solved by memorizing the training distribution. A research program should separate these possibilities before spending a larger compute budget. Eidavyr provides a concrete example through its composable weight-program experiments."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "operator",
        "text": "1. First establish the algebra"
      },
      {
        "type": "paragraph",
        "text": "A weight program is a parameterized transformation intended to change the behavior of a model or an internal representation. For affine maps, the bias must be composed with the matrix rather than treated as an independent additive afterthought. A useful operator instrument therefore checks order, numerical agreement, artifact reload and rollback before fitting a learned writer. Mathematical correctness of an operator does not imply that a language model can learn to select it or generalize it."
      },
      {
        "type": "math",
        "formula": "T₂(T₁(x)) = A₂ A₁ x + A₂ b₁ + b₂",
        "caption": "Composition of two affine maps; ordering and transformed bias are part of the contract."
      },
      {
        "type": "paragraph",
        "text": "Eidavyr's E0 record covers homogeneous and affine NumPy operator checks, ordered composition, bias-aware compilation, bounded repair and artifact reload or rollback. These checks are mechanism-level engineering evidence. They do not establish general text intelligence. The next step is a learned writer trained under an objective that tests whether the program interface offers something not captured by a strong exact control."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "late-binding",
        "text": "2. A ceiling can make a positive result uninformative"
      },
      {
        "type": "table",
        "caption": "Reported development-only late-binding screen on the fixed synthetic grammar.",
        "headers": [
          "Endpoint",
          "Affine fit",
          "Exact ledger"
        ],
        "rows": [
          [
            "Development rows",
            "4,416/4,416",
            "Matches"
          ],
          [
            "Active reversal pairs",
            "288/288",
            "Matches"
          ],
          [
            "Late starts",
            "1,024/1,024",
            "Matches"
          ],
          [
            "Logical prefix bytes",
            "48",
            "2"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "All three endpoints reach the same ceiling for the learned affine fits and the exact ledger. The two-byte logical prefix comparator is much smaller than the 48-byte writer representation for this particular instrument. The result does not falsify every possible weight-program architecture, but it removes the rationale for advancing full E1 on this task. An improved experiment needs unseen combinations, a distribution where the exact ledger is genuinely constrained, or a well-defined additional behavior that the proposed interface can express."
      },
      {
        "type": "chart",
        "title": "Cost of an equally successful synthetic representation",
        "caption": "Reported logical prefix bytes on the fixed development-only grammar. Both representations reached the same endpoint ceilings; this is not full model storage.",
        "panels": [
          {
            "title": "Logical prefix storage",
            "unit": "bytes",
            "max": 50,
            "precision": 0,
            "rows": [
              {
                "label": "Affine writer",
                "value": 48,
                "highlight": true
              },
              {
                "label": "Exact ledger",
                "value": 2
              }
            ]
          }
        ],
        "figureNumber": "FIG. N07.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "language",
        "text": "3. A language model needs a language baseline"
      },
      {
        "type": "table",
        "caption": "Author-disjoint development split, teacher-forced English byte prediction; lower is better.",
        "headers": [
          "Arm",
          "Bits per byte"
        ],
        "rows": [
          [
            "246,432-parameter byte decoder",
            "3.308"
          ],
          [
            "Matched byte n-gram",
            "2.949"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The bounded decoder demonstrates training, reload and a fixed affine inference port. Its development score trails the matched n-gram. This is a stronger limitation than simply noting that the model is small: an inexpensive conventional predictor is better on the measured endpoint. It follows that broad language competence, instruction following, coding and comparisons to large commercial models remain future targets rather than achieved capabilities."
      },
      {
        "type": "chart",
        "title": "A language instrument against its matched control",
        "caption": "Author-disjoint development split, teacher-forced English byte prediction. Lower is better. Broad language competence is unproven.",
        "panels": [
          {
            "title": "Byte prediction",
            "unit": "bits per byte",
            "max": 4,
            "precision": 3,
            "rows": [
              {
                "label": "246,432-parameter decoder",
                "value": 3.308,
                "highlight": true
              },
              {
                "label": "Matched byte n-gram",
                "value": 2.949
              }
            ]
          }
        ],
        "figureNumber": "FIG. N07.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "protocol",
        "text": "4. Design a discriminating instrument"
      },
      {
        "type": "paragraph",
        "text": "A useful mechanism experiment controls not only parameter count but also acquisition rights and information access. An exact baseline must receive the same examples as the learned system. A compiled model should be charged for its operator bases, program state, initialization, and any external decoder or shared covariates. Compare the complete acquisition-to-inference pathway, because a compact final artifact may depend on an expensive or uncounted construction procedure."
      },
      {
        "type": "list",
        "items": [
          "Use exact operator tests as correctness gates, not as evidence for emergent capability.",
          "Pair learned and conventional controls on identical fresh worlds and isolate development from untouched evaluation.",
          "Count persistent bytes, serialized metadata, acquisition examples and reconstruction compute.",
          "Define a task that distinguishes the desired generalization from copying, memorization and direct lookup.",
          "Stop or redesign when the comparator saturates the endpoint; do not weaken the acceptance rule after seeing results."
        ]
      },
      {
        "type": "flow",
        "title": "Evidence gates before increasing the model budget",
        "caption": "Conceptual decision sequence, not an executed Eidavyr milestone.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Operator correctness",
            "detail": "Composition, bias, reload and rollback"
          },
          {
            "label": "Discriminating objective",
            "detail": "Check strong baseline headroom"
          },
          {
            "label": "Matched evaluation",
            "detail": "Freeze fresh worlds and resource accounting"
          },
          {
            "label": "Advance or stop",
            "detail": "Only advance when the mechanism earns its cost"
          }
        ],
        "figureNumber": "FIG. N07.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "interpretation",
        "text": "5. Negative evidence is an allocation decision"
      },
      {
        "type": "paragraph",
        "text": "PMM's matched memory experiments and Khmer Decision Lab's specialist comparisons provide analogous lessons. A learned module can be useful relative to a deliberately weak control and still lose to the strong one. For a compute-constrained program, this is not a failure of ambition; it is the evidence needed to decide which mechanism merits further work. The scientific question remains whether a jointly learned operator basis, causal writer and composition objective can improve retention and generalization in a test where simpler methods cannot already achieve the same result."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Eidavyr README and validation: https://github.com/0x1d1e/eidavyr/blob/main/docs/VALIDATION.md (restricted)."
      },
      {
        "id": "2",
        "text": "Language instrument: https://github.com/0x1d1e/eidavyr/blob/main/docs/LANGUAGE_INSTRUMENT.md (restricted)."
      },
      {
        "id": "3",
        "text": "Research archive, Eidavyr historical evidence: https://github.com/0x1d1e/research/blob/main/docs/reports/eidavyr/index.md (restricted)."
      }
    ]
  },
  {
    "slug": "synthetic-ocr-data-and-provenance",
    "index": "N-08",
    "title": "Synthetic OCR data should be traceable",
    "category": "Language Technology / Vision",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "OCR Foundry's multilingual rendering and reproducible dataset-generation contract, the role of geometric degradation, and how to build a benchmark that cannot be won by memorizing the generator.",
    "relatedProjectSlugs": [
      "ocr-foundry",
      "fintech-ocr",
      "ftc-struct"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Synthetic data gives an OCR researcher control over text, font, layout and degradation. The same control creates a dangerous shortcut: a recognizer can learn the rendering pipeline's signatures rather than real text. The objective is not the maximum number of generated images. It is a data distribution whose assumptions are explicit, whose labels survive transformations, and whose evaluation can reveal gaps between simulated and authentic documents. OCR Foundry separates generation, inspection and evaluation so those assumptions can be tested."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "renderer",
        "text": "1. Render the orthography, not isolated characters"
      },
      {
        "type": "paragraph",
        "text": "A mixed Khmer–English line may need multiple fonts. Rendering individual codepoints independently can break the shaping relationships inside a Khmer cluster. OCR Foundry supports per-span font selection, variable and bucketed line heights, and an opt-in whole-line multilingual rendering path through Pillow RAQM with cluster-aware fallback. The text label follows the chosen normalization contract, while the rendering engine determines the actual glyph placement. Keep those two layers separate so a visually correct line cannot silently change its reference string."
      },
      {
        "type": "paragraph",
        "text": "The documented multilingual-realistic configuration uses a 12-pixel glyph-ink height guard, a 25% clean fraction, Khmer and Latin script-intensity factors, mild rotation and morphological weights. These values are a starting recipe rather than universal optimal settings. The guard checks glyph evidence rather than a nominal font size: a line rendered at a given point size can have very different visible ink extents depending on font and marks."
      },
      {
        "type": "flow",
        "title": "The synthetic rendering contract",
        "caption": "Conceptual Foundry workflow. Shaping, reference text and degradation are separately auditable.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Licensed text + fonts",
            "detail": "Normalize labels; identify source and font digests."
          },
          {
            "label": "Shape and render",
            "detail": "Keep clusters and glyph envelopes intact."
          },
          {
            "label": "Apply degradation",
            "detail": "Seeded transforms with recorded parameters."
          },
          {
            "label": "Dataset + manifest",
            "detail": "Validate image, label and provenance alignment."
          }
        ],
        "figureNumber": "FIG. N08.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "degradation",
        "text": "2. Augmentation is a hypothesis about the capture process"
      },
      {
        "type": "table",
        "caption": "Examples of evaluation strata, not claims that one augmentation replicates all real documents.",
        "headers": [
          "Variation",
          "What it tests"
        ],
        "rows": [
          [
            "Font and size",
            "Shape and fine-mark variation"
          ],
          [
            "Blur / compression",
            "Loss of high-frequency visual evidence"
          ],
          [
            "Contrast / illumination",
            "Foreground-background separability"
          ],
          [
            "Perspective / geometric warp",
            "Distorted line and page geometry"
          ],
          [
            "Clutter / adjacent regions",
            "Detection and crop isolation"
          ],
          [
            "Clean reference render",
            "Whether the base mapping is learned"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The source tree documents 28 augmentation methods, page composition, a 3D Capture Lab, Spectrify Physics Lab and optional Node/Chromium document synthesis with 66 templates. These tools expand the range of renderable conditions. They do not prove coverage of real scanning, camera optics or institutional document layouts. To evaluate an augmentation, compare the model trained with it against a matched model without it on an independently defined condition, including a clean regression check."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "provenance",
        "text": "3. Reproducibility requires more than a seed"
      },
      {
        "type": "paragraph",
        "text": "A deterministic seed controls choices within a known implementation; it does not identify font bytes, library versions, normalization or corpus revisions. OCR Foundry documents reproducibility across worker counts for fixed inputs, fonts, configuration and runtime, with seeded generation using Python augmentation fallbacks rather than native Rust methods. That is a precise boundary. Replacing a font, renderer version or implementation path can change image bytes even when the random seed is identical."
      },
      {
        "type": "code",
        "language": "bash",
        "caption": "Illustrative invocation from the documented calibrated recipe; use rights-cleared corpus and fonts.",
        "code": "ocr-foundry generate --config configs/multilingual-realistic.yml \\\n  --corpus corpus.txt --fonts fonts --output data"
      },
      {
        "type": "paragraph",
        "text": "A useful dataset manifest should identify a normalized label, source document or source line, font digest, renderer/configuration, transformation history and image identity. This enables deduplication and failure investigation without relying on filenames. Raw and LMDB outputs should be validated against the same label manifest. Where artifacts cannot be redistributed, retain digests and permitted aggregate summaries rather than leaking copyrighted text or sensitive images."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "4. Keep the test out of the generator's reach"
      },
      {
        "type": "paragraph",
        "text": "Randomly splitting final rendered images is insufficient when the same text or source document appears under multiple fonts and degradations. Split the source units first; retain linked variants in a single partition. Distinguish rendering generalization (new degradation or font), linguistic generalization (new text) and capture generalization (real images). Every benchmark should declare which dimension is held out. Real documents require an independent, rights-cleared cohort that is not reused to tune the generator."
      },
      {
        "type": "list",
        "items": [
          "Inspect ground-truth labels and rendering geometry before training.",
          "Record empty outputs and crop truncation, not just aggregate character error.",
          "Freeze normalization and baseline versions when comparing external OCR systems.",
          "Report each language, script, length and degradation slice alongside the aggregate.",
          "Archive the evaluation lock, evaluator configuration and permitted predictions."
        ]
      },
      {
        "type": "flow",
        "title": "Separate source units before generating variants",
        "caption": "Conceptual split policy; the branches denote disjoint partitions, not measured dataset sizes.",
        "layout": "branch",
        "steps": [
          {
            "label": "Source documents and lines",
            "detail": "Group linked text and images before splitting."
          },
          {
            "label": "Training",
            "detail": "Render variants for learning."
          },
          {
            "label": "Development",
            "detail": "Tune on separate source units."
          },
          {
            "label": "Frozen evaluation",
            "detail": "Admit independent real or synthetic cohorts."
          }
        ],
        "figureNumber": "FIG. N08.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "status",
        "text": "5. Keep public tooling and experimental claims separate"
      },
      {
        "type": "paragraph",
        "text": "The current repository README identifies OCR Foundry 0.2.2 as the version in the tree, with the public package installed via pip. The project is both a training-data generator and an offline evaluation toolkit; its implementation provides a mechanism for controlled experiments. Any claim that a particular generator recipe improves real-world OCR must still be established on an independently admitted benchmark. FTC-Struct and FinTech OCR use the same distinction between generated evidence and held-out real documents."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "OCR Foundry README and generation recipe: https://github.com/0x1d1e/ocr-foundry."
      },
      {
        "id": "2",
        "text": "Package: https://pypi.org/project/ocr-foundry/. The source-tree version is not asserted to be the latest published PyPI release."
      }
    ]
  },
  {
    "slug": "ocr-from-model-to-review",
    "index": "N-09",
    "title": "From model accuracy to a usable OCR workflow",
    "category": "Applied ML / Document Workflows",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "How recognition, structured page inference, asynchronous service state and human corrections become an inspectable document workflow, with independent evaluation boundaries.",
    "relatedProjectSlugs": [
      "khmerocr-portal",
      "fintech-ocr",
      "ai-portal"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A model score is not a user outcome. A recognizer may transcribe an isolated line accurately while a document workflow fails because the detector clips a region, a reading-order model moves a heading, an API job never completes, or a correction disappears during export. Applied machine learning has to preserve the connection from the original input through model output and human review. The KhmerOCR platform offers a concrete system boundary: FinTech OCR performs recognition and structure work, while the portal handles the browser-facing document workflow."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "pipeline",
        "text": "1. Separate document stages"
      },
      {
        "type": "diagram",
        "diagramKind": "ocr-pipeline",
        "figureNumber": "FIG. N9.1",
        "caption": "Conceptual stages of an OCR pipeline. A line-recognition result is only one part of the document output."
      },
      {
        "type": "paragraph",
        "text": "Page-level inference combines orientation, layout and region detection, line recognition, reading order and table reconstruction. Different failure modes propagate differently. A misclassified image region can be excluded before line recognition. Correctly recognized table-cell text can be associated with the wrong column. A correct text block can become unusable when reading order is wrong. Structured output therefore needs to preserve geometry and relations as well as text."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "contracts",
        "text": "2. Make the service and browser contract explicit"
      },
      {
        "type": "paragraph",
        "text": "The documented KhmerOCR Portal uses Vue and TypeScript and connects to an OCR backend that owns execution, jobs, storage, authentication, quotas and persistence. The portal is not itself an inference runtime. Runtime payload validation is important at this boundary because TypeScript types do not validate an incoming JSON response. The existing repository captures contract fixtures from a running service and separates client-side validation, route access and service integration. This makes the application testable without assuming every API response is valid."
      },
      {
        "type": "paragraph",
        "text": "Asynchronous processing should have an inspectable state transition: acceptance of the upload, queued work, progress, successful output or a classified failure. A transient network failure is not proof that the server-side job stopped; a job identifier and recoverable status contract are necessary to avoid creating duplicates. Document corrections likewise should have a clear relationship to the raw prediction. Users need to know whether they are viewing the machine output, their edits or an exported revision."
      },
      {
        "type": "flow",
        "title": "Inspectable asynchronous document state",
        "caption": "Conceptual success path; interrupted or failed jobs need explicit recovery states.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Upload accepted",
            "detail": "Retain stable job identity."
          },
          {
            "label": "Queued / running",
            "detail": "Expose progress independently of the browser connection."
          },
          {
            "label": "Review result",
            "detail": "Distinguish raw predictions from corrections."
          },
          {
            "label": "Export revision",
            "detail": "Preserve the corrected text and structure."
          }
        ],
        "figureNumber": "FIG. N09.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "metrics",
        "text": "3. Evaluate the system at several boundaries"
      },
      {
        "type": "table",
        "caption": "Recommended evaluation contract; these are categories, not measured production KPIs.",
        "headers": [
          "Layer",
          "Metric or check",
          "Failure it exposes"
        ],
        "rows": [
          [
            "Recognition",
            "CER, exact line match, script slices",
            "Wrong or missing text"
          ],
          [
            "Structure",
            "Region mAP, table structure, ordering",
            "Broken document relations"
          ],
          [
            "Service",
            "Completion, p50/p95 latency, recoverability",
            "Jobs that fail or stall"
          ],
          [
            "Review",
            "Correction preservation, review effort",
            "User edits lost or cumbersome"
          ],
          [
            "Export",
            "Round-trip text and structure consistency",
            "Corrected output not preserved"
          ],
          [
            "Accessibility",
            "Keyboard traversal, contrast, responsive layout",
            "Workflow unusable for some readers"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "Character error rate is computed from normalized reference and predicted strings. It cannot measure whether a result is easy to correct. Conversely, a successful job response does not prove the recognized content is correct. Measure the model and application separately, and join results only through a stable document identity. An end-to-end test should include at least one difficult document and assert that the user's correction survives an export, rather than merely asserting that the download button exists."
      },
      {
        "type": "flow",
        "title": "A model score is only one evaluation boundary",
        "caption": "Conceptual evaluation stack; no production measurements implied.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Inference",
            "detail": "Recognition and page-structure quality"
          },
          {
            "label": "Service",
            "detail": "Completion, latency and recovery"
          },
          {
            "label": "Human review",
            "detail": "Correction preservation and review effort"
          },
          {
            "label": "Export",
            "detail": "Round-trip document consistency"
          }
        ],
        "figureNumber": "FIG. N09.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "reliability",
        "text": "4. Treat failures and access control as part of model deployment"
      },
      {
        "type": "paragraph",
        "text": "A document service processes untrusted files and may receive sensitive content. The review interface should avoid exposing another user's jobs or artifacts. Validate file metadata and paths, restrict privileges, and test recovery behavior under interrupted jobs and expired sessions. For account and quota features, distinguish an administrative restriction from a user action; do not let a frontend control silently override the backend's policy. These are engineering requirements around the model, not substitutes for recognition accuracy."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "release",
        "text": "5. Keep integration status honest"
      },
      {
        "type": "paragraph",
        "text": "The current portal README describes document upload, job progress, result review, corrections, exports, account preferences and operational diagnostics. It documents a same-origin deployment and a backend contract, with browser, component and proxy tests. Proposed deeper integration with the OCR toolkit and developer-facing interfaces needs separate verification; an implemented research export does not prove a deployed service uses it. The same applies to institutional AI Portal features: describe the available user workflow and the source-backed implementation status, not adoption or throughput figures that have not been measured."
      },
      {
        "type": "paragraph",
        "text": "A useful next evaluation compares the complete workflow on a frozen set of representative documents, from submitted input to corrected output. Keep the raw and reviewed representations, classify errors at their originating stage, and measure which changes actually reduce review effort. That is how a better model becomes a better document system."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "KhmerOCR Portal README and API contract documentation: https://github.com/LazyGreed/khmerocr-portal (restricted)."
      },
      {
        "id": "2",
        "text": "FinTech OCR: https://github.com/LazyGreed/fintech-ocr (restricted)."
      }
    ]
  }
];
