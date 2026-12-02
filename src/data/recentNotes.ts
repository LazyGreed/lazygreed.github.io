import type { FieldNote } from '../types/portfolio';

export const recentNotes: FieldNote[] = [
  {
    "slug": "ftc-struct-geometry-first-document-ocr",
    "index": "N-05",
    "title": "FTC-Struct: understanding a document with a much smaller model",
    "category": "Language Technology / Vision",
    "statusNote": "Research draft · Dec 2026",
    "summary": "A 610,000-parameter page-layout model improves on an upstream reference on 500 untouched DocLayNet pages. Separate experiments explain why the table and reading-order components still need work.",
    "relatedProjectSlugs": [
      "ftc-struct",
      "fintech-ocr",
      "ocr-foundry"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A photograph of a report contains text, headings, figures, tables and a reading sequence. Recognizing the characters is only half the job: a computer must also understand which parts belong together and how the page should be read. Large document-layout networks can make that process expensive. FTC-Struct is my investigation into a different strategy: exploit the geometry already visible on the page, use learned visual features where they add value, and measure each task independently. The strongest result is a compact layout model; the table and reading-order results show why making every component neural is not automatically beneficial."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "hypotheses",
        "text": "Three document tasks, three independent questions"
      },
      {
        "type": "paragraph",
        "text": "Page understanding involves different kinds of reasoning. Identifying a paragraph requires locating and classifying a region; reconstructing a table requires relating cells to rows and columns; reading order requires deciding which block comes next. I set a separate parameter budget and quality target for each, because an improvement in layout detection cannot compensate for a broken table."
      },
      {
        "type": "paragraph",
        "text": "The targets compare the small models against established alternatives. Layout has at most 1.2 million parameters and must stay within two mAP points of its reference. Tables have at most 0.8 million parameters and must stay within one TEDS-Struct point. The reading-order model has at most 0.25 million parameters and must beat a parameter-free geometric partitioning rule. These are experimental questions, not a release checklist. The accompanying diagram separates the three tasks."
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
            "Page layout",
            "≤1.2M parameters",
            "Within 2 mAP points of reference model"
          ],
          [
            "Table structure",
            "≤0.8M parameters",
            "Within 1 TEDS-Struct point"
          ],
          [
            "Reading order",
            "≤0.25M parameters",
            "Beat XY-cut"
          ],
          [
            "Geometry alone",
            "Parameter-free",
            "Measure a geometric baseline"
          ],
          [
            "Model diagnosis",
            "Read-only",
            "Diagnose failure without editing weights"
          ]
        ]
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
        "figureNumber": "FIG. N05.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "architecture",
        "text": "Find candidate regions before trying to recognize them"
      },
      {
        "type": "paragraph",
        "text": "The layout model represents possible page regions and their geometric relationships as a graph. The learned component can use positions and neighboring regions together with visual features to assign semantic labels. This decomposition gives us three inspectable stages: generate a candidate box, determine its location, and classify what it contains. An excellent classifier cannot recover content for which no candidate exists."
      },
      {
        "type": "paragraph",
        "text": "A simple parameter-free spatial rule scored 0.074 mAP; a learned geometry-only model reached 0.5027. That comparison suggests that geometric information is useful but the hand-written rule alone does not solve semantic region detection. The compact model uses 610,000 learned parameters. An initial run trained on six of 29 data shards, only about 21% of the available pages. Increasing coverage to all 29 shards and 69,375 pages improved the tested configuration by about 29 points. The initial conclusion that the architecture lacked capacity was withdrawn: the training coverage had been the bottleneck."
      },
      {
        "type": "diagram",
        "diagramKind": "ocr-pipeline",
        "figureNumber": "FIG. N05.2",
        "caption": "Illustrative comparison of text-line geometry. Khmer stacked marks require complete crops before recognition."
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
        "text": "A strong result on pages the model did not select itself on"
      },
      {
        "type": "paragraph",
        "text": "The first full-coverage layout comparison used 500 development pages, which also informed model selection. It reached 0.5504 mAP versus 0.3276 for the reference. To test the selected model on fresh data, the study froze 500 pages from 4,999 untouched DocLayNet test pages using page hashes, verified they did not overlap training or development, and then scored the models."
      },
      {
        "type": "paragraph",
        "text": "The selected model reached 0.5316 mAP; the upstream PP-DocLayout_plus-L model reached 0.2899. Their reported 95% bootstrap confidence intervals are disjoint. Bootstrapping estimates the variability of the score by resampling the evaluation pages. The measured difference is 24.17 percentage points. Because both models are evaluated on the same pages, the comparison is meaningful for that dataset family."
      },
      {
        "type": "math",
        "formula": "Layout gain = (0.5316 − 0.2899) × 100 = 24.17 pp",
        "caption": "Percentage points measure the absolute difference between fractional scores, not a relative percentage increase.",
        "expression": [
          "mrow",
          [
            "mtext",
            "Layout gain"
          ],
          [
            "mo",
            "="
          ],
          [
            "mrow",
            [
              "mo",
              "("
            ],
            [
              "mn",
              "0.5316"
            ],
            [
              "mo",
              "−"
            ],
            [
              "mn",
              "0.2899"
            ],
            [
              "mo",
              ")"
            ]
          ],
          [
            "mo",
            "×"
          ],
          [
            "mn",
            "100"
          ],
          [
            "mo",
            "="
          ],
          [
            "mn",
            "24.17"
          ],
          [
            "mtext",
            " pp"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "This result does not establish that the model generalizes to Cambodian forms, photographed pages or other unseen document domains. The comparator is the upstream 20-class model, not the service's fine-tuned 11-class model. The latter would need a fair, independent cohort with compatible labels."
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
        "text": "The model's main weakness is finding every region"
      },
      {
        "type": "paragraph",
        "text": "Final mAP tells us how well the detector performs overall, but it cannot tell us which stage failed. The development diagnostic separates proposal recall, localization and label accuracy. Proposal recall asks what share of reference regions have a usable candidate among the first 100 proposals. Localization measures how closely candidate boxes match the reference. Label accuracy measures the semantic categories."
      },
      {
        "type": "math",
        "formula": "IoU(A, B) = area(A ∩ B) / area(A ∪ B)",
        "caption": "A is a predicted region and B is its reference region. An IoU of 1 means identical areas; 0 means no overlap.",
        "expression": [
          "mrow",
          [
            "mi",
            "IoU"
          ],
          [
            "mrow",
            [
              "mo",
              "("
            ],
            [
              "mi",
              "A"
            ],
            [
              "mo",
              ","
            ],
            [
              "mi",
              "B"
            ],
            [
              "mo",
              ")"
            ]
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mrow",
              [
                "mi",
                "area"
              ],
              [
                "mrow",
                [
                  "mo",
                  "("
                ],
                [
                  "mi",
                  "A"
                ],
                [
                  "mo",
                  "∩"
                ],
                [
                  "mi",
                  "B"
                ],
                [
                  "mo",
                  ")"
                ]
              ]
            ],
            [
              "mrow",
              [
                "mi",
                "area"
              ],
              [
                "mrow",
                [
                  "mo",
                  "("
                ],
                [
                  "mi",
                  "A"
                ],
                [
                  "mo",
                  "∪"
                ],
                [
                  "mi",
                  "B"
                ],
                [
                  "mo",
                  ")"
                ]
              ]
            ]
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The compact arm has lower proposal recall, 0.782 versus 0.936, but stronger median best IoU, 0.950 versus 0.789, and stronger reported label accuracy, 0.928 versus 0.806. An earlier explanation that blamed labels was therefore corrected. The most useful next improvement is to recover missed regions, not simply enlarge a classifier that performs well on available candidates. Missing proposals remain a weakness on the held-out sample."
      },
      {
        "type": "table",
        "caption": "Development diagnostics isolate different stages; these values are not the held-out mAP scores.",
        "headers": [
          "Diagnostic",
          "Compact model",
          "reference model"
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
                "label": "Compact model",
                "value": 0.782,
                "highlight": true
              },
              {
                "label": "Reference model",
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
                "label": "Compact model",
                "value": 0.95,
                "highlight": true
              },
              {
                "label": "Reference model",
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
                "label": "Compact model",
                "value": 0.928,
                "highlight": true
              },
              {
                "label": "Reference model",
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
        "text": "Measure the actual processing time under equal conditions"
      },
      {
        "type": "paragraph",
        "text": "A small model matters if the system runs faster on the hardware people have. The revised latency experiment times both models while the CPU is idle outside the benchmark, using the same thread count and matched end-to-end layout boundaries. The previous timing taken during training was not fair and was withdrawn. At three threads the measured values are 16.5 and 422.4 milliseconds per page."
      },
      {
        "type": "math",
        "formula": "Speed ratio = 422.4 / 16.5 ≈ 25.6×",
        "caption": "Ratio derived from rounded published timing values; the report quotes approximately 25.5× using its recorded measurements.",
        "expression": [
          "mrow",
          [
            "mtext",
            "Speed ratio"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mn",
              "422.4"
            ],
            [
              "mn",
              "16.5"
            ]
          ],
          [
            "mo",
            "≈"
          ],
          [
            "mn",
            "25.6"
          ],
          [
            "mo",
            "×"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "This is a layout-stage comparison on the benchmark host, not the speed of converting an entire PDF into editable text. Recognition, table reconstruction, input decoding and application overhead have their own costs. Report them separately rather than transferring a single-stage speed ratio to the complete product."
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
            "Upstream reference",
            "422.4"
          ]
        ]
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
                "label": "Upstream reference",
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
        "text": "A table's structure needs more than a small network"
      },
      {
        "type": "paragraph",
        "text": "Table reconstruction must place every cell into its row and column, including spanning cells and irregular layouts. The tested table model achieved 0.6736 TEDS-Struct versus 0.8194 for its reference on a corrected, locked document-level test split. The gap of 14.58 points is much larger than the one-point tolerance. This is a negative result."
      },
      {
        "type": "paragraph",
        "text": "Two evaluation errors were corrected before interpreting the gap. The original image-based split allowed 165 documents to straddle training and testing, and different evaluation paths could use different reconstruction settings. The revised protocol groups samples by source document and uses the same reconstruction configuration during scoring, ablation and timing."
      },
      {
        "type": "paragraph",
        "text": "The submitted model uses only 45,700 of its permitted 800,000 parameters. Increasing a diagnostic version to 202,400 parameters improves the submitted score by only 0.8 points. The study identifies the column representation as a bottleneck; simply adding more weights is not justified by this evidence."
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
                "label": "Reference model",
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
        "text": "A simple rule can beat a learned ordering model"
      },
      {
        "type": "paragraph",
        "text": "When a page has multiple columns, the order in which text is extracted changes its meaning. XY-cut is a geometric method that recursively splits page regions along whitespace. A learned ordering model reproduced the original rule's 0.9403 score and improved to 0.9544 in its best configuration. But when the geometric rule received the correct page direction, it reached 1.0000 on the tested setup."
      },
      {
        "type": "paragraph",
        "text": "The direction is supplied by the evaluation, not inferred by the rule. A right-to-left-only diagnostic reached 1.0000, and a linear readout on fixed features scored 0.9996, while predicting page direction itself was at chance because that cue was absent from the inputs. This points to missing input information rather than a demonstrated need for greater model capacity. A practical system must infer direction from available data and handle mixed-direction pages."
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
        "text": "A working exported model is not yet a deployed service"
      },
      {
        "type": "paragraph",
        "text": "The compact layout model was exported to ONNX, a portable neural-network format. On 500 pages, the recorded export comparison showed maximum absolute logit difference 4.05×10⁻⁵, zero detection mismatches and an mAP difference of 2.4×10⁻⁸. These checks test whether the exported program reproduces the original numerical behavior."
      },
      {
        "type": "paragraph",
        "text": "The loader also checks the identity of its model and metadata files before loading. An eight-page CPU smoke test demonstrated package inference. None of these steps installs the new model into the document service, and no checkpoint has been promoted. That distinction prevents a research result from being mistaken for a deployed capability."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "next-steps",
        "text": "The next question is whether the layout result survives real documents"
      },
      {
        "type": "paragraph",
        "text": "The study now has an evidence-led roadmap: improve proposal recall, compare against the deployed taxonomy on a fair independent cohort, test real Khmer–English scanned and photographed documents, redesign the table's column representation, and evaluate reading direction without supplied answers."
      },
      {
        "type": "paragraph",
        "text": "This is why separating the tasks matters. We have a useful compact layout result under measured conditions, a failed table hypothesis and an ordering experiment in which a simple rule wins once the relevant information is supplied. Those findings show where to spend the next compute budget and which mechanisms do not yet deserve integration."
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
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "FTC-Struct research experiment and export-parity report, reviewed 1 December 2026. The underlying branch and checkpoints are not publicly released. Numerical results, test design and limitations are reported in this article."
      },
      {
        "id": "2",
        "text": "DocLayNet, the public document-layout dataset used for the reported same-family evaluation.",
        "url": "https://github.com/DS4SD/DocLayNet"
      },
      {
        "id": "3",
        "text": "PP-DocLayout_plus-L is the upstream reference named in the study; no comparison against the deployed 11-class fine-tune is claimed."
      }
    ],
    "keyTakeaways": [
      "A 0.61M-parameter layout model achieved 0.5316 mAP versus 0.2899 for an upstream reference on 500 untouched test pages: +24.17 percentage points.",
      "Matched layout processing on three CPU threads took 16.5 ms/page versus 422.4 ms/page. This is layout latency, not complete OCR latency.",
      "The table model missed its quality target; the learned order model lost to a geometric rule given page direction. No new checkpoint is deployed."
    ],
    "terms": [
      {
        "term": "Layout detection",
        "definition": "Finding regions such as headings, paragraphs, pictures and tables and assigning their categories."
      },
      {
        "term": "mAP",
        "definition": "Mean average precision: a summary of detection precision and recall across the evaluated classes and localization thresholds; higher is better."
      },
      {
        "term": "IoU",
        "definition": "Intersection over union, the area of overlap between two regions divided by their union area."
      },
      {
        "term": "TEDS-Struct",
        "definition": "Tree-edit-distance-based similarity of table structure, excluding cell text; higher is better."
      },
      {
        "term": "Held-out test",
        "definition": "Examples not used to fit or select the model."
      },
      {
        "term": "Oracle direction",
        "definition": "Correct page-reading direction supplied to an algorithm rather than inferred from its inputs."
      }
    ]
  },
  {
    "slug": "measuring-agent-coordination-overhead",
    "index": "N-06",
    "title": "How much does it cost to coordinate a team of AI coding agents?",
    "category": "Agent Systems",
    "statusNote": "Engineering research · Dec 2026",
    "summary": "Quintet measures the coordination overhead of three workflow variants using scripted tasks, showing why fewer handoffs do not automatically mean lower latency or cost.",
    "relatedProjectSlugs": [
      "quintet",
      "murmur"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "AI coding agents can work in parallel, but somebody must decide what each agent owns, check their work and combine the results. Those steps are easy to overlook when the headline is simply that several agents completed a task. Quintet is a practical coordination system, and its experiments ask how to retain meaningful verification without wasting the coordinator's time on bookkeeping. The useful comparison is not the number of agents or tools available: it is the total cost of delivering a verified result."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "architecture",
        "text": "Organize the work, not just the agents"
      },
      {
        "type": "paragraph",
        "text": "The public Quintet workflow uses four specialized worker roles: research, implementation, independent review and acceptance checking. The coordinator delegates through existing coding platforms and requires exclusive file ownership for parallel writers. A separate integration check tests the combined result. The released V1 workflow sequences handoffs; V2 also tracks dependencies and evidence validity."
      },
      {
        "type": "paragraph",
        "text": "Proposed improvements use a lightweight path for one isolated writer, batch checks for independent streams, and reserve a full dependency graph for work that genuinely depends on earlier changes. The proposed V3 runtime performs more scheduling and recovery itself. Both proposals are under review; they should not be described as the released default behavior."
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
        "text": "Compare the same tasks under the same acceptance rules"
      },
      {
        "type": "paragraph",
        "text": "The offline comparison uses real local Git and verification scripts with scripted worker inputs. Six scenarios include a routine change, two independent changes, stale evidence, an ownership conflict, an interrupted session and an integration failure. Three repetitions per variant produce 18 cases for each workflow, 54 in total. The same acceptance checks must pass before resource reductions are interpreted."
      },
      {
        "type": "paragraph",
        "text": "All three variants passed every case. The improved V2 reduced installed rule bytes from 23,848 to 17,671; proposed V3 reduced average coordinator turns from 3.17 to 1.67 and calls from 28.50 to 11.00. Yet its average replay time increased from 1.14 to 5.06 seconds, and estimated cost rose from $0.04710 to $0.05880. The estimate uses fixture payloads and synthetic usage, not actual provider billing."
      },
      {
        "type": "math",
        "formula": "Reduction in coordinator calls = (28.50 − 11.00) / 28.50 ≈ 61.4%",
        "caption": "Relative reduction in the replayed coordinator-facing calls, not total tokens, end-to-end latency or billed cost.",
        "expression": [
          "mrow",
          [
            "mfrac",
            [
              "mrow",
              [
                "mn",
                "28.50"
              ],
              [
                "mo",
                "−"
              ],
              [
                "mn",
                "11.00"
              ]
            ],
            [
              "mn",
              "28.50"
            ]
          ],
          [
            "mo",
            "≈"
          ],
          [
            "mn",
            "61.4"
          ],
          [
            "mo",
            "%"
          ]
        ]
      },
      {
        "type": "table",
        "caption": "Offline replay means across 18 trials per method; these are not live-provider results.",
        "headers": [
          "Metric",
          "Original workflow (V2)",
          "Revised workflow (V2)",
          "Proposed workflow (V3)"
        ],
        "rows": [
          [
            "Accepted trials",
            "18/18",
            "18/18",
            "18/18"
          ],
          [
            "Workflow instruction bytes",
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
        "type": "chart",
        "title": "Three workflow variants: coordination and execution costs",
        "caption": "18 accepted scripted trials per method. Panels have distinct units; replay time and estimated dollars are not live provider measurements.",
        "panels": [
          {
            "title": "Coordinator turns",
            "unit": "mean turns",
            "max": 4,
            "precision": 2,
            "rows": [
              {
                "label": "Original workflow (V2)",
                "value": 3.17
              },
              {
                "label": "Revised workflow (V2)",
                "value": 3.17
              },
              {
                "label": "Proposed workflow (V3)",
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
                "label": "Original workflow (V2)",
                "value": 28.5
              },
              {
                "label": "Revised workflow (V2)",
                "value": 25.5
              },
              {
                "label": "Proposed workflow (V3)",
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
                "label": "Original workflow (V2)",
                "value": 1.14
              },
              {
                "label": "Revised workflow (V2)",
                "value": 1.42
              },
              {
                "label": "Proposed workflow (V3)",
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
        "text": "A small change should not require a large process"
      },
      {
        "type": "paragraph",
        "text": "A one-file task with no dependencies can often follow a direct implementation and verification path. In the routine single-stream replay, original V2 used nine coordinator-facing calls, improved V2 six and V3 five. With two independent streams, the counts were 25, 24 and nine. The proposed runtime reduces repeated coordinator interactions in these scenarios."
      },
      {
        "type": "paragraph",
        "text": "Dependencies remain important when one change alters another's inputs. A successful test from an older revision may become invalid; a conflicting file write needs to be caught before integration. All replayed variants detect the scripted violations and stale evidence. That is evidence about these scenarios, not a proof that the system can handle every possible live-agent behavior."
      },
      {
        "type": "table",
        "caption": "Routine-case coordinator-facing protocol counts.",
        "headers": [
          "Scenario",
          "Original workflow (V2)",
          "Revised workflow (V2)",
          "Proposed workflow (V3)"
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
                "label": "Original workflow (V2)",
                "value": 9
              },
              {
                "label": "Revised workflow (V2)",
                "value": 6
              },
              {
                "label": "Proposed workflow (V3)",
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
                "label": "Original workflow (V2)",
                "value": 25
              },
              {
                "label": "Revised workflow (V2)",
                "value": 24
              },
              {
                "label": "Proposed workflow (V3)",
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
        "text": "What a live evaluation needs to measure"
      },
      {
        "type": "paragraph",
        "text": "A fair provider-backed comparison would pair tasks by starting repository, model, access and acceptance criteria. It would record actual input, output and cached tokens, billing, retries and time to a verified result. The final code should be independently checked regardless of the orchestration variant."
      },
      {
        "type": "paragraph",
        "text": "Measure routine and dependent work separately, because their overhead is different. A coordinator with fewer turns can still consume more provider tokens or require more worker time. The current experiment establishes a useful coordination trade-off and motivates a live study; it does not claim a cost advantage for the proposed runtime."
      },
      {
        "type": "list",
        "items": [
          "Pair tasks by acceptance requirements, starting repository state, model and provider access; balance routine and dependent work.",
          "Record actual provider input, output and cached token counts, real billed usage, retries and wall time.",
          "Evaluate task quality independently rather than declaring success when a workflow reaches its terminal state.",
          "Separate orchestration latency from worker execution time and setup cost; test interruption recovery with an explicit expected revision."
        ]
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Quintet public project and current installation/workflow documentation.",
        "url": "https://github.com/LazyGreed/quintet"
      },
      {
        "id": "2",
        "text": "Adaptive V2 proposal, under review on 1 December 2026.",
        "url": "https://github.com/LazyGreed/quintet/pull/4"
      },
      {
        "id": "3",
        "text": "Proposed V3 runtime and offline three-arm replay, under review on 1 December 2026.",
        "url": "https://github.com/LazyGreed/quintet/pull/5"
      }
    ],
    "keyTakeaways": [
      "All three workflow variants passed 18/18 scripted acceptance cases in the reported comparison.",
      "The proposed runtime lowered mean coordinator-facing calls from 28.50 to 11.00 but had higher replay wall time and estimated cost.",
      "The replay uses scripted adapters and local Git; live-provider cost and model behavior remain unmeasured."
    ],
    "terms": [
      {
        "term": "Coordinator",
        "definition": "The agent or runtime responsible for assigning work, dependencies and final checks."
      },
      {
        "term": "Workstream",
        "definition": "A bounded unit of work with explicit ownership and acceptance criteria."
      },
      {
        "term": "Revision-bound evidence",
        "definition": "A verification result tied to the exact code revision that was tested."
      },
      {
        "term": "Offline replay",
        "definition": "A scripted reproduction of workflow actions, not a live model-provider experiment."
      }
    ]
  },
  {
    "slug": "controls-before-model-capacity",
    "index": "N-07",
    "title": "Can a model learn small programs that change its own behavior?",
    "category": "Machine Learning / Memory",
    "statusNote": "Research note · Dec 2026",
    "summary": "Eidavyr investigates composable parameter changes, but perfect synthetic fits and a working byte decoder are not enough when simpler controls match or beat them.",
    "relatedProjectSlugs": [
      "eidavyr",
      "pmm",
      "khmer-decision-lab"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A neural network stores behavior in its learned parameters. Rather than repeat a long instruction history, could a model learn small transformations that change its behavior, compose several changes in order and later reverse them? Eidavyr explores that idea. The challenge is not to demonstrate that matrices can be multiplied or that a tiny model can fit a toy example. It is to show that learning the transformation gives an advantage over an inexpensive exact method. The early experiments explain why a strong baseline is essential before increasing model capacity."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "operator",
        "text": "First make the mathematical operation correct"
      },
      {
        "type": "paragraph",
        "text": "Two transformations that each contain a matrix and offset cannot be composed by simply adding their offsets. The second matrix also acts on the first offset. Their order can change the outcome. An operator prototype must check the full composition, numerical consistency, serialization and rollback before a trained writer is evaluated."
      },
      {
        "type": "paragraph",
        "text": "Eidavyr's initial NumPy experiments verify those properties for homogeneous and affine representations, including bounded repair and artifact reload. These checks establish that an implementation can express the transformation. They do not establish that a language model can learn when to use it. The equation below explains the algebra rather than claiming a new learning algorithm."
      },
      {
        "type": "math",
        "formula": "T₂(T₁(x)) = A₂ A₁ x + A₂ b₁ + b₂",
        "caption": "T₁ and T₂ are two affine transformations of input x. Each has a matrix A and an offset b. Applying the second after the first multiplies the matrices and also transforms the first offset, so the order generally matters.",
        "expression": [
          "mrow",
          [
            "msub",
            [
              "mi",
              "T"
            ],
            [
              "mn",
              "2"
            ]
          ],
          [
            "mrow",
            [
              "mo",
              "("
            ],
            [
              "msub",
              [
                "mi",
                "T"
              ],
              [
                "mn",
                "1"
              ]
            ],
            [
              "mrow",
              [
                "mo",
                "("
              ],
              [
                "mi",
                "x"
              ],
              [
                "mo",
                ")"
              ]
            ],
            [
              "mo",
              ")"
            ]
          ],
          [
            "mo",
            "="
          ],
          [
            "msub",
            [
              "mi",
              "A"
            ],
            [
              "mn",
              "2"
            ]
          ],
          [
            "msub",
            [
              "mi",
              "A"
            ],
            [
              "mn",
              "1"
            ]
          ],
          [
            "mi",
            "x"
          ],
          [
            "mo",
            "+"
          ],
          [
            "msub",
            [
              "mi",
              "A"
            ],
            [
              "mn",
              "2"
            ]
          ],
          [
            "msub",
            [
              "mi",
              "b"
            ],
            [
              "mn",
              "1"
            ]
          ],
          [
            "mo",
            "+"
          ],
          [
            "msub",
            [
              "mi",
              "b"
            ],
            [
              "mn",
              "2"
            ]
          ]
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "late-binding",
        "text": "A perfect result can still fail to distinguish a mechanism"
      },
      {
        "type": "paragraph",
        "text": "The development-only synthetic grammar tests whether a fitted affine writer can respond to a sequence of instructions, including reversal pairs and starts that occur later in the sequence. It reached 4,416/4,416 development rows, 288/288 reversal pairs and 1,024/1,024 late starts. Those numbers look impressive until the exact ledger is included: it reaches the same ceiling using two logical prefix bytes instead of 48."
      },
      {
        "type": "paragraph",
        "text": "The ledger is a simple explicit record of what the synthetic grammar requires. The measured byte count covers logical prefix state, not a whole model or storage system. Because the exact solution matches all outcomes, the experiment does not provide evidence that the learned interface offers an advantage. A successor needs a condition where direct lookup or the exact ledger cannot already saturate the task."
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
        "text": "Before claiming language intelligence, compare with a language predictor"
      },
      {
        "type": "paragraph",
        "text": "The separate language instrument trains a 246,432-parameter English byte decoder and evaluates it on text by authors excluded from training. Its teacher-forced development score is 3.308 bits per byte. A matched byte n-gram achieves 2.949, which is better because the correct text receives more probability. The model can be trained and reloaded, but the prediction objective has not surpassed the conventional baseline."
      },
      {
        "type": "paragraph",
        "text": "This result is useful because it rules out an inflated conclusion. A compact operator interface plus a fitted language decoder is not evidence of instruction following, coding, reasoning or parity with a commercial model. The basic text objective must first demonstrate meaningful improvement under fair comparisons."
      },
      {
        "type": "table",
        "caption": "Author-disjoint development split, teacher-forced English byte prediction; lower is better.",
        "headers": [
          "Method",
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
        "type": "chart",
        "title": "English byte prediction versus a statistical baseline",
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
        "text": "Design a test with genuine room for improvement"
      },
      {
        "type": "paragraph",
        "text": "Give learned and conventional methods the same observations. Count the bytes needed for their parameter bases, program state and serialized metadata, as well as the compute needed to construct and apply them. Hold development and final test worlds apart. A proposed efficiency claim must include setup costs, not just the final payload size."
      },
      {
        "type": "paragraph",
        "text": "A discriminating objective should require generalization to unfamiliar instruction combinations or a resource constraint that affects the competing exact method. Set the success margin before the run and check that it can actually be reached. If the strong baseline is already perfect, change the scientific question instead of declaring a tie a success."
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
        "text": "What the negative evidence buys us"
      },
      {
        "type": "paragraph",
        "text": "The broad research question remains whether jointly learning a shared operator basis, a causal program writer and a composition objective can improve retention and generalization. The current evidence does not establish that advantage. Correct mathematical operators, successful serialization and small-scale fitting are foundations; the exact-control and language-prediction results define the next obstacles."
      },
      {
        "type": "paragraph",
        "text": "For a compact-model research program, this discipline saves computation. PMM's matched memory controls and Khmer Decision Lab's specialist comparisons follow the same principle. Train a larger model only after a smaller controlled test distinguishes the proposed mechanism from simpler alternatives."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Eidavyr mathematical validation, development-only mechanism pilot and English language-instrument report, reviewed 1 December 2026. The implementation is not publicly released; no general-language capability or commercial-model comparison is claimed."
      },
      {
        "id": "2",
        "text": "Related research articles in this notebook: PMM's predictive-memory experiments and PHOENIX's behavior-transfer experiments."
      }
    ],
    "keyTakeaways": [
      "The affine transformation prototype verifies composition and rollback; this is mathematical correctness, not general intelligence.",
      "On a fixed synthetic task, both learned and exact methods reached all measured endpoints; the exact method used two logical prefix bytes versus 48.",
      "The 246,432-parameter English byte decoder trails a matched statistical predictor. The wider learning hypothesis remains unproven."
    ],
    "terms": [
      {
        "term": "Affine transformation",
        "definition": "A map x ↦ Ax + b, combining a matrix A and offset b."
      },
      {
        "term": "Weight program",
        "definition": "In this research, a compact parameter transformation intended to alter model behavior."
      },
      {
        "term": "Exact control",
        "definition": "A non-learned algorithm that solves the specified task directly from the available information."
      },
      {
        "term": "N-gram",
        "definition": "A statistical predictor using a short sequence of preceding text units."
      }
    ]
  },
  {
    "slug": "synthetic-ocr-data-and-provenance",
    "index": "N-08",
    "title": "How to generate realistic OCR training data without fooling your benchmark",
    "category": "Language Technology / Vision",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "OCR Foundry turns licensed text into controlled training images, records their provenance and separates generated training examples from independent evaluation.",
    "relatedProjectSlugs": [
      "ocr-foundry",
      "fintech-ocr",
      "ftc-struct"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A text recognition model learns from examples of images paired with correct text. When labeled documents are scarce, one practical option is to create new examples by rendering existing text in different fonts and simulating realistic capture conditions. But a model trained and tested on the same generator can become excellent at recognizing that generator rather than real documents. OCR Foundry is the public toolkit I built to make synthetic data useful as an experimental instrument instead of an uncontrolled collection of pictures."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "renderer",
        "text": "Rendering text means preserving how its characters belong together"
      },
      {
        "type": "paragraph",
        "text": "A Khmer consonant and its combining marks must be shaped together. Drawing each Unicode character separately can destroy the actual written form, even if the label string remains correct. OCR Foundry supports mixed Khmer–English font selection and an optional whole-line multilingual rendering path that respects clusters. It can vary line height while guarding against clipped ink."
      },
      {
        "type": "paragraph",
        "text": "The documented realistic-rendering recipe uses a minimum 12-pixel glyph-ink height, 25% clean examples, separate intensity factors for Khmer and Latin scripts, and mild rotation and morphological transformation weights. Those settings are a reproducible starting point, not universal optimal values. Inspect visible ink rather than trusting a nominal font size."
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
        "text": "Capture variation should represent a testable assumption"
      },
      {
        "type": "paragraph",
        "text": "Real documents may be scanned, photographed, compressed, blurred, rotated or unevenly lit. A synthetic generator can imitate some of those effects. Each transformation is an assumption about a real condition; use an independent evaluation to discover whether it actually improves recognition of that condition."
      },
      {
        "type": "paragraph",
        "text": "The public package includes 28 transformations, page composition, a 3D Capture Lab, Spectrify Physics Lab and optional browser-based document synthesis with 66 templates. These tools make controlled variation possible. The number of transformations or templates is not a measured indication of realism or a guaranteed accuracy gain."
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
        "type": "heading",
        "level": 2,
        "id": "provenance",
        "text": "A seed is not enough to reproduce an image"
      },
      {
        "type": "paragraph",
        "text": "Random seeds control choices made by a known implementation. They do not identify the input font, text, renderer, normalization policy or installed software. The documented seeded generation can reproduce outputs across worker counts when those dependencies and inputs remain fixed; its seeded path uses Python augmentation fallbacks rather than native Rust transformations."
      },
      {
        "type": "paragraph",
        "text": "Record each sample's reference label, source identity, font digest, configuration, software revision and transformations. A digest identifies particular bytes, so investigators can check whether two artifacts really match. This makes it possible to audit clipping, rendering errors or duplicated labels without assuming that matching filenames mean matching content. Distribute only data and fonts with appropriate rights."
      },
      {
        "type": "code",
        "language": "bash",
        "caption": "Illustrative invocation from the documented calibrated recipe; use rights-cleared corpus and fonts.",
        "code": "ocr-foundry generate --config configs/multilingual-realistic.yml \\\n  --corpus corpus.txt --fonts fonts --output data"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "Keep the evaluation independent of the training generator"
      },
      {
        "type": "paragraph",
        "text": "If the same source sentence is rendered in ten fonts and split randomly afterwards, closely related content may appear in both partitions. Split source documents and lines before producing variants, keeping related images in the same partition. Test different kinds of generalization separately: unfamiliar wording, new typography, new capture conditions and genuine real documents."
      },
      {
        "type": "paragraph",
        "text": "A useful report includes per-script and per-length errors, clean and degraded conditions, empty predictions and examples of failure. Pin normalization and baseline versions. A rights-cleared real-document cohort should stay independent of generator tuning. This prevents an impressive synthetic score from being presented as real-world performance."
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
        "text": "A public tool that enables better experiments"
      },
      {
        "type": "paragraph",
        "text": "OCR Foundry provides generation, dataset inspection, page composition and offline comparison tools. The source tree reports version 0.2.2, while the package listing identifies published versions. The package can be used independently of FinTech OCR."
      },
      {
        "type": "paragraph",
        "text": "Its purpose is to let researchers control the conditions that might improve recognition, then measure those changes against real evidence. A generator has succeeded at its engineering role when the data is traceable and the test can expose its weaknesses. The accuracy benefit of any particular recipe still requires a separate model experiment."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "OCR Foundry public source, README and multilingual rendering configuration.",
        "url": "https://github.com/0x1d1e/ocr-foundry"
      },
      {
        "id": "2",
        "text": "OCR Foundry Python package and published release information.",
        "url": "https://pypi.org/project/ocr-foundry/"
      }
    ],
    "keyTakeaways": [
      "Render complete Khmer and multilingual lines while preserving the intended reference text.",
      "Use controlled capture transformations, deterministic generation and a traceable record of source and font identities.",
      "Separate source units before rendering variations, and keep real-document evaluation outside generator tuning."
    ],
    "terms": [
      {
        "term": "Synthetic data",
        "definition": "Training examples produced by a program rather than directly collected from the world."
      },
      {
        "term": "Augmentation",
        "definition": "A controlled change to an image, such as blur, contrast or geometric distortion."
      },
      {
        "term": "Provenance",
        "definition": "The record of where a sample came from and how it was produced."
      },
      {
        "term": "Data leakage",
        "definition": "Information shared between training and evaluation in a way that can make the measured result misleading."
      }
    ]
  },
  {
    "slug": "ocr-from-model-to-review",
    "index": "N-09",
    "title": "What it takes to turn an OCR model into a useful document application",
    "category": "Applied ML / Document Workflows",
    "statusNote": "Engineering note · Dec 2026",
    "summary": "Recognition accuracy is only one part of the problem. KhmerOCR Portal shows how model outputs, asynchronous processing, human corrections and exports fit together in an application people can use.",
    "relatedProjectSlugs": [
      "khmerocr-portal",
      "fintech-ocr",
      "ai-portal"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Suppose you upload a scanned form, wait for processing and receive text that contains a few mistakes. You need to know whether the job completed, find the wrong words, correct them and download an output that preserves your work. None of those needs is fully captured by a model's recognition score. I built document-AI tooling around this complete workflow: FinTech OCR performs machine-learning recognition and structure analysis, while KhmerOCR Portal provides the browser-facing workflow. The connection between them turns a research model into an inspectable engineering system."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "pipeline",
        "text": "A document is more than a collection of recognized lines"
      },
      {
        "type": "paragraph",
        "text": "The recognition network predicts text for a crop. At document level, the system must first correct orientation, find regions, read lines, identify relationships and reconstruct structures such as tables. A perfectly recognized cell can still appear in the wrong column. A heading in the wrong position changes the reading sequence. A meaningful document therefore carries both text and structural information."
      },
      {
        "type": "paragraph",
        "text": "Separate the stages so a failure can be traced to its source. Comparing reference crops and predicted crops diagnoses recognition versus detection, while table and order measures assess relationships. This is the same design principle behind the independent FTC-Struct research tasks."
      },
      {
        "type": "diagram",
        "diagramKind": "ocr-pipeline",
        "figureNumber": "FIG. N09.1",
        "caption": "Illustrative comparison of text-line geometry. Khmer stacked marks require complete crops before recognition."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "contracts",
        "text": "Connect model execution to an understandable user workflow"
      },
      {
        "type": "paragraph",
        "text": "The browser application submits documents and observes processing through a backend service. The service owns execution, storage, authentication, quotas and persistent job state. The portal owns the user-facing upload, progress, review and export interface. This separation keeps a model change from requiring a complete redesign of the browser."
      },
      {
        "type": "paragraph",
        "text": "An interrupted network connection is not proof that processing stopped. Use a stable job identity and recoverable status rather than automatically resubmitting files. Validate data coming from the service at runtime, not just through compile-time types. Keep raw model predictions and the user's corrections distinguishable so an export can preserve the intended revision."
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
        "text": "Measure success at every boundary"
      },
      {
        "type": "paragraph",
        "text": "Character error rate measures the edits needed to turn a recognition prediction into the reference. Layout accuracy measures region detection; table and order metrics measure structural relationships. Neither tells you whether a user can complete the document. A service can return a successful response while the text is wrong, or recognize text accurately while the interface loses corrections."
      },
      {
        "type": "paragraph",
        "text": "Evaluate model quality and application behavior separately, then connect the outcomes through stable document identities. A representative end-to-end test should upload a difficult document, observe processing, make a correction, export the result and verify that the intended correction survives. Accessibility checks should include keyboard navigation, readable text and recoverable errors."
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
        "text": "Treat access and failure recovery as core engineering"
      },
      {
        "type": "paragraph",
        "text": "Document inputs may contain sensitive information or malformed files. Users must not see another user's jobs or artifacts, and backend access rules should not be bypassed by the browser interface. Verify file handling, authorization, job recovery and expired-session behavior independently of model quality."
      },
      {
        "type": "paragraph",
        "text": "The portal uses runtime response validation, browser and proxy tests and separately maintained user and administration workflows. These engineering checks improve confidence in the boundary, but they do not establish real-world service uptime or recognition quality. Report those endpoints only when actually measured."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "release",
        "text": "A better model is useful when it reduces the work people must do"
      },
      {
        "type": "paragraph",
        "text": "The documented application supports document uploads, job progress, review, edits, exports, account preferences and diagnostics. The underlying inference remains a backend responsibility. New model exports and integration proposals are not deployed features until verified through the service."
      },
      {
        "type": "paragraph",
        "text": "The next useful evaluation follows representative documents from submitted input to reviewed output, categorizes mistakes by their source and measures correction effort. A model change should reduce that effort without breaking the surrounding workflow. That is how research into better recognition becomes a better document application."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "KhmerOCR Portal documented application features and API contract, reviewed 1 December 2026. The source is restricted; the user workflow and engineering boundaries are described here."
      },
      {
        "id": "2",
        "text": "FinTech OCR case study and FTC-Struct research article in this notebook provide the model and structure background."
      }
    ],
    "keyTakeaways": [
      "Keep recognition, document structure, service reliability and user experience separate enough to measure each.",
      "Give users an inspectable processing state and preserve the difference between model predictions and human edits.",
      "Evaluate a complete upload-to-export task, not merely a successful model response."
    ],
    "terms": [
      {
        "term": "OCR",
        "definition": "Optical character recognition, which turns images of text into machine-readable text."
      },
      {
        "term": "Asynchronous job",
        "definition": "A processing task that can continue while the browser waits or reconnects."
      },
      {
        "term": "API contract",
        "definition": "The agreed format and behavior of communication between a service and its client."
      },
      {
        "term": "Human-in-the-loop",
        "definition": "A workflow that lets people inspect and correct automated output."
      }
    ]
  }
];
