import type { FieldNote } from '../types/portfolio';
import { recentNotes } from './recentNotes';
import { researchNotes } from './researchNotes';
import { extendedResearchNotes } from './extendedResearchNotes';

const foundationalNotes: FieldNote[] = [
  {
    "slug": "designing-efficient-khmer-ocr-architectures",
    "index": "N-01",
    "title": "Teaching a computer to read Khmer: inside an efficient OCR model",
    "category": "Language Technology / Vision",
    "statusNote": "Technical note · Dec 2026",
    "summary": "Why reading Khmer is a different engineering problem from reading English, and how six recognition architectures balance image detail, sequence length and CPU inference cost.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry",
      "ftc-struct"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Imagine photographing a page of Khmer text and asking a computer to turn it into editable words. For a person, the characters form a familiar line. For a model, that line is an array of colored pixels, with marks that sit above, below and around its consonants. Optical character recognition (OCR) must translate that two-dimensional arrangement into a correctly ordered text sequence. I built FinTech OCR to investigate this problem and to make accurate document processing practical on ordinary hardware. The design is useful beyond Khmer because it exposes a general question: where should a vision model spend its computation?"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "geometry-of-stacked-clusters",
        "text": "Why the shape of a Khmer line matters"
      },
      {
        "type": "paragraph",
        "text": "Khmer consonants can carry dependent vowels and subscript consonants, forming visual clusters whose vertical extent is important. Unlike a simple row of isolated Latin letters, a Khmer line can have meaningful ink at several heights. The text's logical character order is not a direct left-to-right scan of those individual marks. English words embedded in Khmer text introduce yet another distribution of character shapes and heights."
      },
      {
        "type": "paragraph",
        "text": "Start by checking the cropped image rather than blaming the recognition network. A box that clips a subscript makes the intended text ambiguous. Enlarging every box is not a complete solution either, because a neighboring line may intrude. I separate reference crops from detector-produced crops to measure how much error begins before recognition. That comparison gives the next model change a specific purpose."
      },
      {
        "type": "diagram",
        "diagramKind": "ocr-pipeline",
        "figureNumber": "FIG. N01.1",
        "caption": "Illustrative text-line envelopes: Khmer marks need vertical space around the base consonant."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "recognizer-design",
        "text": "Six models, one recognition problem"
      },
      {
        "type": "paragraph",
        "text": "The toolkit has six interchangeable neural recognition backbones, the part of a model that converts a line image into useful features. Some reuse established PaddleOCR model families; the sixth is an original compact convolutional design. The line detector remains a separate component. Each recognizer uses the same overall training and inference interface, so changing the backbone need not change the whole application."
      },
      {
        "type": "paragraph",
        "text": "Version 6 uses a grayscale input window of 96 pixels, a convolutional stem, grouped attention across image rows, and depthwise convolution blocks with squeeze-and-excitation. Those blocks learn visual patterns while limiting the number of operations. A small vocabulary gives a roughly 1.25M-parameter inference model. This is a configuration-specific size, not proof that the compact version is the most accurate. The table and figure compare footprint, not recognition quality."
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
        "text": "Turn visual features into the right number of text steps"
      },
      {
        "type": "paragraph",
        "text": "A recognizer reduces the width of its image to a sequence of feature vectors. If it compresses that sequence too aggressively, it may leave fewer positions than are needed to emit the reference text. CTC uses an extra blank label and merges repeated adjacent predictions, so a target with consecutive identical characters needs additional blank-separated time steps."
      },
      {
        "type": "paragraph",
        "text": "This creates a design constraint: preserve enough horizontal steps to express the chosen text representation while retaining vertical detail for Khmer marks. A larger crop alone does not guarantee a useful time axis. Report impossible alignments and errors by text length, and compare tokenization with the same normalized references."
      },
      {
        "type": "math",
        "formula": "T ≈ floor(W / s);   T ≥ U + R",
        "caption": "W is the input image width, s is the effective horizontal stride, and T is the number of resulting time steps. U counts target tokens, and R counts adjacent repeated-token pairs, which require an intervening blank. Padding and layer geometry can change T.",
        "expression": [
          "mrow",
          [
            "mi",
            "T"
          ],
          [
            "mo",
            "≈"
          ],
          [
            "mo",
            "⌊"
          ],
          [
            "mfrac",
            [
              "mi",
              "W"
            ],
            [
              "mi",
              "s"
            ]
          ],
          [
            "mo",
            "⌋"
          ],
          [
            "mo",
            ";"
          ],
          [
            "mspace"
          ],
          [
            "mi",
            "T"
          ],
          [
            "mo",
            "≥"
          ],
          [
            "mi",
            "U"
          ],
          [
            "mo",
            "+"
          ],
          [
            "mi",
            "R"
          ]
        ]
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
        "text": "What makes a small model fast in practice?"
      },
      {
        "type": "paragraph",
        "text": "A checkpoint with fewer learned weights can still run slowly. Tensor shapes, image resizing, padding, CPU thread count, the final vocabulary projection and the runtime itself affect latency and memory. A vocabulary with thousands of extra classes can make the output layer dominate the footprint of a small backbone. I therefore treat the complete inference path as the unit of measurement, not a single convolution."
      },
      {
        "type": "paragraph",
        "text": "To compare alternatives, hold the line image, output vocabulary and decoding method constant. Measure single-line processing time, batch throughput, memory and cold start separately. Export a selected model to ONNX, a portable neural-network representation, and check whether the exported program reproduces the original predictions before treating the two as interchangeable."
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
        "text": "How to tell whether an OCR improvement is real"
      },
      {
        "type": "paragraph",
        "text": "A useful evaluation counts missing, inserted and substituted characters against the intended transcript. It should also show which scripts and capture conditions are difficult. A pooled score may improve even while the model systematically deletes rare Khmer signs. Measure Khmer, English and mixed-language lines; inspect examples of crop clipping, blur, long sequences and unfamiliar fonts separately."
      },
      {
        "type": "math",
        "formula": "CER = (S + D + I) / N",
        "caption": "S = substitutions, D = deletions, I = insertions, N = characters in the reference. Lower is better; CER can exceed 100% when insertions are numerous.",
        "expression": [
          "mrow",
          [
            "mi",
            "CER"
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
                "S"
              ],
              [
                "mo",
                "+"
              ],
              [
                "mi",
                "D"
              ],
              [
                "mo",
                "+"
              ],
              [
                "mi",
                "I"
              ]
            ],
            [
              "mi",
              "N"
            ]
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The next experiment follows the measured cause of failure. Better cropping, more effective use of color, language-aware decoding and a different neural backbone solve different problems. FTC-Struct extends this idea from a line to the whole page: assess region proposals, semantic classification, tables and reading order independently. The six-model interface makes those controlled comparisons possible without implying that every architecture is ready for every script."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "FinTech OCR recognition architecture and inference documentation, reviewed 1 December 2026. The implementation is not public; the architecture and configuration-specific counts needed to interpret this article are described above."
      },
      {
        "id": "2",
        "text": "OCR Foundry, public source and dataset-generation documentation.",
        "url": "https://github.com/0x1d1e/ocr-foundry"
      },
      {
        "id": "3",
        "text": "Graves et al. (2006), Connectionist Temporal Classification: the original method for labeling unsegmented sequences.",
        "url": "https://www.cs.toronto.edu/~graves/icml_2006.pdf"
      }
    ],
    "keyTakeaways": [
      "Preserve the complete visual evidence before asking a model to recognize it.",
      "Compare six recognition designs through a shared interface; the compact v6 model has about 1.25 million parameters including a small-vocabulary head.",
      "Measure text accuracy and runtime independently, on both clean and difficult documents."
    ],
    "terms": [
      {
        "term": "OCR",
        "definition": "Optical character recognition: converting text in images into machine-readable characters."
      },
      {
        "term": "CTC",
        "definition": "Connectionist temporal classification: a training and decoding method that aligns an input sequence with text without requiring per-character positions."
      },
      {
        "term": "Parameter",
        "definition": "A learned number in a neural network; parameter count estimates model size, not necessarily speed or accuracy."
      },
      {
        "term": "CER",
        "definition": "Character error rate, the number of editing operations needed to transform a prediction into its reference, divided by reference length."
      }
    ]
  },
  {
    "slug": "investigating-bounded-communication-between-ai-agents",
    "index": "N-02",
    "title": "Do two AI coding agents fix bugs better than one?",
    "category": "Agent Systems",
    "statusNote": "Research report · Dec 2026",
    "summary": "Murmur separates diagnosis from repair and tests whether a small structured message improves software fixes, rather than assuming that multi-agent collaboration is beneficial.",
    "relatedProjectSlugs": [
      "murmur",
      "quintet"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Imagine an AI coding assistant receiving a failed test. Should it repair the code directly, or should another AI first diagnose the problem and pass along a short report? The second option sounds more organized, but every extra model call costs time and computation. I designed Murmur to test whether the information exchanged by two agents actually improves the final patch. The experiment is deliberately small enough to control: a debugger sees more evidence, a fixer receives a restricted view, and hidden software tests determine the result."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "isolation-as-clarity",
        "text": "Design the experiment so the answer is testable"
      },
      {
        "type": "paragraph",
        "text": "Murmur gives the debugger the buggy JavaScript source and the diagnostic output. The fixer receives only the source and whichever message its assigned condition allows. It cannot search the debugger's history, inspect the raw trace or independently retrieve the withheld test cases. Candidate patches run in an isolated environment. A patch succeeds because it passes hidden tests, not because its explanation sounds credible."
      },
      {
        "type": "paragraph",
        "text": "This separation matters because an agent with unrestricted tools could rediscover the missing information, making it impossible to tell whether the handoff helped. The experiment controls access to information as well as message format."
      },
      {
        "type": "diagram",
        "diagramKind": "agent-handoff",
        "figureNumber": "FIG. N02.1",
        "caption": "Conceptual separation between observation-heavy diagnosis and a fixer with limited information. The experimental control receives only source."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "channel",
        "text": "What can fit in a two-kilobyte diagnosis?"
      },
      {
        "type": "paragraph",
        "text": "The communication limit is 2,048 UTF-8 bytes, not 2,048 tokens. The structured message has five fields: the failure category, the likely location, supporting evidence, uncertainty and constraints on the fix. A prose version can communicate the same idea without field names. A blank structured version keeps the shape but removes useful content, testing whether the format itself changes behavior."
      },
      {
        "type": "paragraph",
        "text": "The runner checks format and byte size before the message is delivered. It rejects oversized or empty content rather than cutting off a decisive clue silently. Provider-native JSON validation can ensure that required fields exist, but a correctly structured message may still exceed the independent byte cap."
      },
      {
        "type": "code",
        "language": "typescript",
        "caption": "Conceptual representation of the actual five-field channel; values still need validation.",
        "code": "type Handoff = {\n  failure_class: string;\n  locus: string;\n  evidence: string;\n  uncertainty: string;\n  constraints: string;\n};\n// Serialize, count UTF-8 bytes, validate, then deliver."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "findings",
        "text": "The extra diagnosis did not establish a repair advantage"
      },
      {
        "type": "paragraph",
        "text": "The retry-controlled evaluation repeats the same task blocks across the comparison conditions. Source-only repair resolved 10 of 12 blocks, structured repair resolved nine, and the blank structured message resolved ten. These outcomes matter because they do not reward an impressive-looking report that fails to improve the actual code."
      },
      {
        "type": "paragraph",
        "text": "A harder subset was selected because the source-only screen had previously failed. In that separate test, source-only first attempts resolved eight of 12 blocks, while structured and blank messages each resolved seven. Allowing source-only up to three attempts resolved ten blocks. Neither comparison establishes a ranking that generalizes to all software tasks; both constrain the tested communication hypothesis."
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
            "Resolved cases, retries controlled",
            "10/12",
            "9/12",
            "10/12"
          ],
          [
            "Hard cases, first attempt",
            "8/12",
            "7/12",
            "7/12"
          ],
          [
            "Hard cases, code only, best of three",
            "10/12",
            "N/A",
            "N/A"
          ]
        ]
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
        "text": "A well-formed message is not necessarily a valuable message"
      },
      {
        "type": "paragraph",
        "text": "A separate prompt-format experiment on 18 November compared four authored prompts. Strict first attempts resolved 9/12 for the minimal prompt, 7/12 for the schema prompt, 7/12 for an extended prompt and 4/12 when provider-enforced structure was used. The latter eliminated malformed-schema rejections, but one response still exceeded the byte cap at 2,668 bytes. The format improved one property of the system, not its repair outcome."
      },
      {
        "type": "paragraph",
        "text": "A credible accounting includes the debugger call even if its message is rejected. Count retries, model errors and successful fixes separately. One additional agent cannot be described as more efficient just because it sends a short message; it must reduce the complete cost of a correct repair or improve its success probability."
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
        "text": "When would collaboration actually be worth it?"
      },
      {
        "type": "paragraph",
        "text": "The tested fixtures involve small, relatively clean single-module bugs. A large application failure with several files, a long continuous-integration log or expensive investigation could create a different information bottleneck. That is a reason to test a fresh condition, not to declare the current study a success."
      },
      {
        "type": "paragraph",
        "text": "A successor experiment would hold the repair model and call budget fixed while comparing source alone, a bounded raw evidence excerpt and a generated diagnosis. Use paired tasks and hidden tests, and measure time-to-correct-patch, additional inference cost and cases where the handoff causes harm. Quintet applies the same lesson to practical orchestration: coordination should earn its cost and the final change should receive independent verification."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Murmur controlled repair and prompt-format study records, 17–18 November 2026. These are reported internal experimental outcomes; source code and hidden fixtures are not publicly available."
      },
      {
        "id": "2",
        "text": "Quintet, public agent-coordination workflow documentation.",
        "url": "https://github.com/LazyGreed/quintet"
      }
    ],
    "keyTakeaways": [
      "The debugger-to-fixer message is limited to 2,048 UTF-8 bytes.",
      "In the retry-controlled study, source-only repair resolved 10/12 task blocks versus 9/12 with structured diagnosis; the blank message also resolved 10/12.",
      "Message-format compliance and repair quality are separate measurements; the tested conditions did not demonstrate a collaboration advantage."
    ],
    "terms": [
      {
        "term": "Agent",
        "definition": "A model-based software assistant that receives a task and produces actions or text."
      },
      {
        "term": "Handoff",
        "definition": "Information passed from a diagnosing agent to a separate repairing agent."
      },
      {
        "term": "Control",
        "definition": "A comparison condition designed to isolate the effect being studied."
      },
      {
        "term": "Null result",
        "definition": "An experiment that does not establish the expected advantage under its measured conditions."
      }
    ]
  },
  {
    "slug": "experiments-in-predictive-memory",
    "index": "N-03",
    "title": "How much memory does a small language model really need?",
    "category": "Machine Learning / Memory",
    "statusNote": "Research report · Dec 2026",
    "summary": "PMM compares recurrent and explicit-memory language models on Khmer text under matched resource budgets, then applies the lessons to independently verified code repair.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A language model that reads a long document needs some way to retain earlier information. One approach keeps previous text available for attention; another updates a compact state as each new input arrives. A separate memory store could help, but it also consumes storage and computation. PMM asks whether a small model can use those resources more effectively than an ordinary recurrent model. I began with Khmer next-byte prediction, where training exposure and memory size can be measured, and have since shifted the active research direction toward local models that carry out bounded software edits."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "surprise-driven-updates",
        "text": "What should a model choose to remember?"
      },
      {
        "type": "paragraph",
        "text": "A model may encounter a surprising new fact or many repeated tokens that add little information. Prediction error offers one possible signal for deciding when to update a memory. But surprising noise can waste storage, and a familiar fact can still matter later. A useful update policy must earn its space against simple recency and equal-size recurrent controls."
      },
      {
        "type": "paragraph",
        "text": "The schematic and equation illustrate a possible residual-gated mechanism: compute the difference between the input and its prediction, then use that signal together with prior state to determine how much to write. This is an explanatory design example, not a claim that every PMM experiment implements that exact equation."
      },
      {
        "type": "math",
        "formula": "e_t = x_t − f(h_{t−1});   g_t = σ(W[x_t; e_t; h_{t−1}])",
        "caption": "At step t, x is the input, h is the preceding state, f predicts the input, e is the prediction error, W contains learned weights, and σ maps the resulting gate to a number between zero and one. This is an illustrative update, not the exact PMM implementation.",
        "expression": [
          "mtable",
          [
            "mtr",
            [
              "mtd",
              [
                "mrow",
                [
                  "msub",
                  [
                    "mi",
                    "e"
                  ],
                  [
                    "mi",
                    "t"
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
                    "x"
                  ],
                  [
                    "mi",
                    "t"
                  ]
                ],
                [
                  "mo",
                  "−"
                ],
                [
                  "mi",
                  "f"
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
                      "h"
                    ],
                    [
                      "mrow",
                      [
                        "mi",
                        "t"
                      ],
                      [
                        "mo",
                        "−"
                      ],
                      [
                        "mn",
                        "1"
                      ]
                    ]
                  ],
                  [
                    "mo",
                    ")"
                  ]
                ]
              ]
            ]
          ],
          [
            "mtr",
            [
              "mtd",
              [
                "mrow",
                [
                  "msub",
                  [
                    "mi",
                    "g"
                  ],
                  [
                    "mi",
                    "t"
                  ]
                ],
                [
                  "mo",
                  "="
                ],
                [
                  "mi",
                  "σ"
                ],
                [
                  "mrow",
                  [
                    "mo",
                    "("
                  ],
                  [
                    "mi",
                    "W"
                  ],
                  [
                    "mrow",
                    [
                      "mo",
                      "["
                    ],
                    [
                      "msub",
                      [
                        "mi",
                        "x"
                      ],
                      [
                        "mi",
                        "t"
                      ]
                    ],
                    [
                      "mo",
                      ";"
                    ],
                    [
                      "msub",
                      [
                        "mi",
                        "e"
                      ],
                      [
                        "mi",
                        "t"
                      ]
                    ],
                    [
                      "mo",
                      ";"
                    ],
                    [
                      "msub",
                      [
                        "mi",
                        "h"
                      ],
                      [
                        "mrow",
                        [
                          "mi",
                          "t"
                        ],
                        [
                          "mo",
                          "−"
                        ],
                        [
                          "mn",
                          "1"
                        ]
                      ]
                    ],
                    [
                      "mo",
                      "]"
                    ]
                  ],
                  [
                    "mo",
                    ")"
                  ]
                ]
              ]
            ]
          ]
        ]
      },
      {
        "type": "diagram",
        "diagramKind": "memory-recurrence",
        "figureNumber": "FIG. N03.1",
        "caption": "Conceptual recurrent read/write feedback. A persistent memory should be evaluated against a same-budget recurrence without the added memory interface."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "method",
        "text": "Measure prediction instead of mistaking it for reasoning"
      },
      {
        "type": "paragraph",
        "text": "The earlier research predicts each next UTF-8 byte of Khmer text. During teacher-forced evaluation the model receives the real previous bytes, not its own generated output. A probability model that assigns high probability to the correct next byte receives a lower bits-per-byte score. This makes resource-matched comparisons possible, but it does not test whether a model can sustain a useful conversation or execute a task."
      },
      {
        "type": "paragraph",
        "text": "The evaluation also separates positions with relevant repeated patterns appearing far earlier in the stream. A score beyond 512 is a specific recurrence-distance slice, not a claim that the model understands all context longer than 512. The whole-test distribution matters because a memory mechanism can help a narrow slice and harm other positions."
      },
      {
        "type": "math",
        "formula": "bpb = −(1/N) Σ log₂ p(b_t | b_<t)",
        "caption": "N is the number of reference bytes. The indexed byte is the actual next byte; its probability is conditioned on all preceding bytes. The sum averages negative log base-two probabilities; lower bits per byte means better prediction.",
        "expression": [
          "mrow",
          [
            "mi",
            "bpb"
          ],
          [
            "mo",
            "="
          ],
          [
            "mo",
            "−"
          ],
          [
            "mfrac",
            [
              "mn",
              "1"
            ],
            [
              "mi",
              "N"
            ]
          ],
          [
            "munderover",
            [
              "mo",
              "∑"
            ],
            [
              "mrow",
              [
                "mi",
                "t"
              ],
              [
                "mo",
                "="
              ],
              [
                "mn",
                "1"
              ]
            ],
            [
              "mi",
              "N"
            ]
          ],
          [
            "msub",
            [
              "mi",
              "log"
            ],
            [
              "mn",
              "2"
            ]
          ],
          [
            "mi",
            "p"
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
                "b"
              ],
              [
                "mi",
                "t"
              ]
            ],
            [
              "mo",
              "∣"
            ],
            [
              "msub",
              [
                "mi",
                "b"
              ],
              [
                "mrow",
                [
                  "mo",
                  "<"
                ],
                [
                  "mi",
                  "t"
                ]
              ]
            ],
            [
              "mo",
              ")"
            ]
          ]
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "results",
        "text": "The stronger baseline changes the conclusion"
      },
      {
        "type": "paragraph",
        "text": "Three small backbone families were trained at roughly eight passes over comparable quantities of Khmer text. The selective state-space model leads the reported test comparison at 0.7584 overall and 0.7264 beyond 512, ahead of the GRU and Transformer in this specific regime. This is useful evidence about a controlled model and training budget, not a universal ranking of architectures."
      },
      {
        "type": "paragraph",
        "text": "The explicit-memory result is more revealing. At one pass, the augmented GRU improves the long-distance slice from 1.0506 to 0.9611 bits per byte relative to a windowed GRU, but a wider ordinary GRU reaches 0.8865. A separate pooled memory read fails against an equal-byte state-space control. A gated copy experiment shows a real improvement on recurrence-selected positions covering 4.90% of test bytes, yet misses its locked margin by 0.00520 bits per byte. The whole-test effect and false-copy rate remain unresolved."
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
        "text": "Apply the same standard to a model that edits code"
      },
      {
        "type": "paragraph",
        "text": "The active direction changes the endpoint from byte prediction to an independently verified edit. A small coding model must select and perform a bounded modification, and executable tests determine whether the result works. This gives a more direct capability measure than a favorable next-token probability."
      },
      {
        "type": "paragraph",
        "text": "A deterministic enumerator is a strong comparator for mechanical repairs: it can search valid edits without learning a language model. I want a controlled task where neither enumeration nor a short-context shortcut already solves the problem. Separate acquisition, memory, retrieval and the final action, and charge their complete resource cost. The earlier Khmer results are retained as evidence, but no general-purpose coding or long-context reasoning capability is claimed."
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
        "text": "PMM reported results and coding-track decision, reviewed 1 December 2026. The Khmer measurements are three-seed teacher-forced comparisons; the active coding research is not a released model."
      }
    ],
    "keyTakeaways": [
      "Compare memory mechanisms against an equally resourced recurrent network, not just a weaker short-window model.",
      "A selective state-space model reached 0.7584 overall bits per byte in the recorded eight-pass Khmer comparison.",
      "Explicit-memory experiments did not establish the desired equal-byte improvement; coding is now the active direction."
    ],
    "terms": [
      {
        "term": "Recurrent state",
        "definition": "A fixed-size representation updated as a sequence is processed."
      },
      {
        "term": "GRU",
        "definition": "Gated recurrent unit, a recurrent neural architecture with learned update gates."
      },
      {
        "term": "SSM",
        "definition": "State-space model, a model that carries information through a state transition; selective variants adapt that transition to input."
      },
      {
        "term": "Bits per byte (bpb)",
        "definition": "Average negative base-two log probability of the correct next byte; lower is better."
      }
    ]
  },
  {
    "slug": "language-technologies-for-underrepresented-scripts",
    "index": "N-04",
    "title": "Building language technology for Khmer: text, speech and voice",
    "category": "Language Technology",
    "statusNote": "Technical note · Dec 2026",
    "summary": "How Khmer script and limited labeled data influence OCR, speech-to-text and text-to-speech, with an honest look at what the current speech prototypes can and cannot do.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "khmer-asr",
      "khmer-tts"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Language technologies are often designed around English, where enormous datasets and mature tools are available. Khmer presents a different combination of writing conventions, sounds and data availability. A document recognizer must read stacked marks; a speech recognizer must turn sounds into consistent Khmer text; a voice synthesizer must turn that text back into understandable speech. I work on all three because they reveal a shared question: which linguistic information must a system preserve before a compact neural model can succeed?"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "shared-structural-bottlenecks",
        "text": "A shared text representation, three different tasks"
      },
      {
        "type": "paragraph",
        "text": "A Khmer text string contains Unicode codepoints, which are the encoded characters, but those codepoints may form clusters that appear together visually. Words are not consistently separated by spaces, and English names and numbers often occur inside Khmer prose. A text-normalization policy defines the form used for training and evaluation; changing that policy can change an error rate without changing the prediction."
      },
      {
        "type": "paragraph",
        "text": "Each modality uses the representation differently. OCR preserves the intended label while rendering its shape, speech recognition must compare consistent character and cluster references, and synthesis needs pronunciation, word boundaries and pauses. Sharing the text policy does not mean sharing an entire model."
      },
      {
        "type": "diagram",
        "diagramKind": "script-complexity",
        "figureNumber": "FIG. N04.1",
        "caption": "Conceptual shared text interface across visual recognition, speech recognition and speech synthesis."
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
        "text": "Speech recognition: first establish a usable baseline"
      },
      {
        "type": "paragraph",
        "text": "The current Khmer ASR implementation follows a V2 research specification. It can train and decode candidate acoustic models with CTC or a recurrent neural transducer, export them through ONNX, and time integer-quantized CPU versions. Four text-unit strategies compare characters, clusters and subword groupings. Zipformer is a proposed encoder to compare, not an experimentally established winner."
      },
      {
        "type": "paragraph",
        "text": "The initial pipeline operates end-to-end on synthetic inputs and random-initialized models. This tests implementation and runtime feasibility. In a separate reported Khmer FLEURS dataset experiment, adapting Whisper medium with low-rank parameter updates gave a strict character error rate of 0.592045, about 59.2%, which is not usable. A large-v3 zero-shot attempt collapsed during decoding; it is not a valid recognition score. Fix reference normalization and independent speaker or source splits before comparing custom encoders."
      },
      {
        "type": "math",
        "formula": "RTF = processing time / audio duration",
        "caption": "Real-time factor (RTF) measures processing speed relative to the recording. A value below 1 is faster than real time, but does not measure transcription accuracy.",
        "expression": [
          "mrow",
          [
            "mi",
            "RTF"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mtext",
              "processing time"
            ],
            [
              "mtext",
              "audio duration"
            ]
          ]
        ]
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
        "text": "Speech synthesis: isolate the part that fails"
      },
      {
        "type": "paragraph",
        "text": "A voice model first interprets written text and predicts acoustic features; a separate neural vocoder converts those features into sound. The experimental Khmer TTS design represents pronunciation and orthography at the cluster level, then pools representations by word and predicts duration. This makes word-level timing testable, but the current acoustic model has not demonstrated intelligible speech."
      },
      {
        "type": "paragraph",
        "text": "Both the cluster-step and word-step models trained for 40,000 updates on 69 clips. In a one-rater check, both scored 1/5 on all eight held-out items, with 100% character error rate across 15 unassisted syntheses. Real-mel vocoder copies received 3/5 and 1.1% human-verified assisted character error. The assistance and input conditions differ, so the figure is diagnostic rather than a fair ranking. Supplying real acoustic features gives a reason to investigate predicted features and timing supervision before replacing the vocoder."
      },
      {
        "type": "table",
        "caption": "Reported small internal listening check; one rater, not a general population estimate.",
        "headers": [
          "Method",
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
        "text": "What should count as progress?"
      },
      {
        "type": "paragraph",
        "text": "Use the same text-normalization version and freeze evaluation before training. Report Khmer and mixed-language behavior separately. For OCR, classify missing visual evidence and decoding errors; for ASR, distinguish acoustic and alignment errors; for TTS, distinguish pronunciation, duration and waveform failures. Human-reviewed examples reveal problems that a single average can hide."
      },
      {
        "type": "paragraph",
        "text": "The practical objective is usable technology for Khmer speakers on realistic hardware. A small exported model is not a successful speech recognizer, and a plausible waveform is not intelligible speech. These prototypes create a foundation for the next controlled experiments. Establish accuracy first, then test latency, naturalness and deployment under explicit acceptance criteria."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Khmer ASR V2 specification and reported FLEURS adaptation evaluation, reviewed 1 December 2026. Runtime preflight does not establish real-speech accuracy."
      },
      {
        "id": "2",
        "text": "Khmer TTS experimental acoustic and listening-test records, reviewed 1 December 2026. Listening evidence is limited to the stated sample and one rater."
      },
      {
        "id": "3",
        "text": "OCR Foundry, public multilingual rendering tools.",
        "url": "https://github.com/0x1d1e/ocr-foundry"
      }
    ],
    "keyTakeaways": [
      "Use a consistent text representation across training and evaluation, while respecting the distinct needs of images, audio and speech.",
      "The speech-recognition project has an implemented V2 runtime prototype, but real-speech quality has not cleared its acceptance gate.",
      "The voice-synthesis experiments identify an intelligibility failure in the predicted-acoustic-feature path; the project is not release-ready."
    ],
    "terms": [
      {
        "term": "ASR",
        "definition": "Automatic speech recognition: audio to text."
      },
      {
        "term": "TTS",
        "definition": "Text-to-speech: text to audio."
      },
      {
        "term": "Orthographic cluster",
        "definition": "A group of written characters forming a meaningful visual unit, such as a consonant and its combining marks."
      },
      {
        "term": "Mel spectrogram",
        "definition": "A representation of sound over time and perceptually spaced frequency bands."
      },
      {
        "term": "Vocoder",
        "definition": "A model that turns acoustic features into a waveform."
      }
    ]
  }
];

// Keep every archive, filtered list and homepage preview in numeric note order.
export const fieldNotes: FieldNote[] = [
  ...foundationalNotes,
  ...recentNotes,
  ...researchNotes,
  ...extendedResearchNotes,
].sort((a, b) => Number(a.index.slice(2)) - Number(b.index.slice(2)));
