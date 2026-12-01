import type { FieldNote } from '../types/portfolio';

/** Additional research and engineering articles; restricted evidence requires publication clearance. */
export const extendedResearchNotes: FieldNote[] = [
  {
    "slug": "glyphfold-color-preserving-ocr",
    "index": "N-17",
    "title": "GlyphFold: what gets lost when an OCR model sees in grayscale?",
    "category": "Language Technology / Vision",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "A proposed line-conditioned color projection for compact Khmer OCR: preserve useful chromatic contrast without assuming that a one-channel backbone is automatically faster than an RGB model.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry"
    ],
    "keyTakeaways": [
      "Different colors can become identical under a fixed grayscale conversion, erasing small but important writing marks.",
      "A proposed lightweight frontend selects two bounded color coefficients for each line while preserving the compact recognition backbone.",
      "The decisive test compares fixed grayscale, a learned projection and a matched native RGB recognizer on held-out color stress and real CPU cost."
    ],
    "terms": [
      {
        "term": "Chromatic contrast",
        "definition": "A difference in color that need not produce a difference in brightness."
      },
      {
        "term": "Projection",
        "definition": "A mapping from several input channels into fewer output channels."
      },
      {
        "term": "Null space",
        "definition": "Input differences mapped to zero by a linear transformation."
      },
      {
        "term": "CER",
        "definition": "Character error rate: transcription edits divided by the reference character count."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Imagine a Khmer sign with a colored vowel mark on a differently colored background. The two colors may look distinct to a person but have nearly identical brightness. A grayscale recognizer could receive no evidence of that mark at all. GlyphFold investigates whether a very small color-aware input stage can prevent this loss without replacing a compact text-recognition network. The goal is not to make every image more colorful; it is to preserve the information that matters for the transcript."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "color-collision",
        "text": "1. Why a single fixed grayscale map cannot preserve everything"
      },
      {
        "type": "paragraph",
        "text": "A normal grayscale conversion combines red, green and blue into one brightness value. It is a rank-one linear map from a three-dimensional color vector to a scalar. Two different RGB colors can have a difference in the map's two-dimensional null space, and therefore become indistinguishable. A learned recognizer downstream cannot reconstruct evidence that was completely discarded by its input transformation. Khmer marks are especially useful stress cases because a tiny missing region can change the written text."
      },
      {
        "type": "paragraph",
        "text": "The proposed remedy is a line-conditioned rather than globally fixed projection. A different mixture may recover useful contrast for a particular image, but no single scalar can distinguish every possible pair of colors. A line containing several incompatible color collisions may still lose information. That limit is part of the experiment, not something the architecture is assumed to overcome."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "architecture",
        "text": "2. Preserve the existing recognizer; change the input carefully"
      },
      {
        "type": "paragraph",
        "text": "FinTech OCR v6 is a compact convolutional recognition model. The reference training configuration uses a 96-pixel-high grayscale input, a centered 32-row stem and full-height context branch, an encoder width of 128, and CTC sequence prediction. GlyphFold proposes to calculate two chromatic differences and a bounded pair of coefficients from inexpensive line-level image statistics. Both original recognition branches receive the resulting one-channel image."
      },
      {
        "type": "math",
        "formula": "z = Y + a(x) U + b(x) V",
        "expression": [
          "mrow",
          [
            "mi",
            "z"
          ],
          [
            "mo",
            "="
          ],
          [
            "mi",
            "Y"
          ],
          [
            "mo",
            "+"
          ],
          [
            "mi",
            "a"
          ],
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
            "b"
          ],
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
          ],
          [
            "mi",
            "V"
          ]
        ],
        "caption": "Y is the existing luminance channel; U and V are documented color differences such as R−G and B−G. Coefficients a and b depend on the line image x. Zero coefficients reproduce grayscale before normalization."
      },
      {
        "type": "flow",
        "title": "Where color information enters the recognizer",
        "caption": "Proposed architecture, not an implemented or measured model.",
        "layout": "sequence",
        "steps": [
          {
            "label": "RGB crop",
            "detail": "Retain three channels during image decoding."
          },
          {
            "label": "Line-conditioned projection",
            "detail": "Estimate bounded coefficients and reduce to one scalar image."
          },
          {
            "label": "Compact v6 recognizer",
            "detail": "Keep both visual branches and the existing text-sequence head."
          },
          {
            "label": "Transcription",
            "detail": "Decode and measure errors against a reference."
          }
        ],
        "figureNumber": "FIG. N17.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "comparison",
        "text": "3. A useful control is a real RGB recognizer"
      },
      {
        "type": "paragraph",
        "text": "Adding a small projection to a grayscale backbone does not mean the complete system accepts one-channel input. It still decodes and processes RGB, calculates statistics and allocates projection buffers. A native RGB version may only change the cost of early layers. Compare the alternatives under the same input geometry, data exposure, vocabulary and decoder. The proposed projection starts with a cap of 10,000 additional learned parameters, but parameter count alone is not a runtime metric."
      },
      {
        "type": "table",
        "caption": "Planned comparison methods. These are design descriptions, not experimental results.",
        "headers": [
          "Method",
          "Information supplied to recognizer"
        ],
        "rows": [
          [
            "Fixed grayscale",
            "One fixed scalar per pixel"
          ],
          [
            "Native RGB",
            "Three input channels"
          ],
          [
            "Learned projection",
            "One image-conditioned scalar per pixel"
          ]
        ]
      },
      {
        "type": "flow",
        "title": "An independent evaluation of color compression",
        "caption": "Planned paired comparison. No ground-truth glyph mask is available at inference.",
        "layout": "branch",
        "steps": [
          {
            "label": "Same source rendering",
            "detail": "Create matched RGB and grayscale variants."
          },
          {
            "label": "Fixed grayscale",
            "detail": "Establish conventional quality and cost."
          },
          {
            "label": "Learned projection",
            "detail": "Test contrast recovery with the compact backbone."
          },
          {
            "label": "Native RGB",
            "detail": "Check whether the projection actually earns its extra stage."
          }
        ],
        "figureNumber": "FIG. N17.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evidence",
        "text": "4. What would count as a successful result?"
      },
      {
        "type": "paragraph",
        "text": "Train with ordinary color augmentation and a matched alternative that deliberately exposes color collisions. When synthetic glyph masks are reliable, use them only for training and analysis to assess contrast around small marks. Evaluate unfamiliar collision families separately, plus clean documents and authentic rights-cleared images. Record saturation, clipping, script-specific character errors and failure examples. A gain on the exact collision colors used for training is not enough to show generalization."
      },
      {
        "type": "paragraph",
        "text": "Finally measure complete CPU time, including image decode, preprocessing, projection, inference and text decoding. A quality gain over grayscale may be supported even if native RGB wins the efficiency comparison. The proposal is unrun: no new checkpoint, quality gain, deployment improvement or validated novelty is claimed. The next step is to register the controls and establish a faithful RGB reference before fitting the projection."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "GlyphFold proposal, 1 December 2026: task-conditioned chromatic compression for FinTech OCR v6. Architecture and controls are proposed; no outcome-bearing experiment has run."
      }
    ]
  },
  {
    "slug": "acet-learning-from-coding-agent-experience",
    "index": "N-18",
    "title": "Can a cheaper AI coding agent learn from a stronger agent's past work?",
    "category": "Agent Systems",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "ACET proposes to reuse verified coding experience as compact retrieval cards, isolating whether stronger source-agent experience provides additional value without retraining the recipient model.",
    "relatedProjectSlugs": [
      "quintet",
      "murmur"
    ],
    "keyTakeaways": [
      "Keep the receiving model frozen and compare identical retrieval pipelines using different sources of experience.",
      "Distinguish the benefit of any memory from the incremental benefit of experience produced by a stronger model.",
      "Charge source generation, compilation, retrieval and verification before claiming a lower cost per successful repair."
    ],
    "terms": [
      {
        "term": "Harness",
        "definition": "The software environment that connects a model to tools, prompts and execution."
      },
      {
        "term": "Experience card",
        "definition": "A compact record of a prior task, its fix, verification and mistakes to avoid."
      },
      {
        "term": "Negative transfer",
        "definition": "A retrieved example that makes a later task harder or leads to an incorrect result."
      },
      {
        "term": "Amortization",
        "definition": "Distributing an initial acquisition cost across later uses."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "An AI coding assistant may spend many expensive attempts learning how an unfamiliar repository works. A later, cheaper assistant might benefit from that work if the useful discoveries can be retrieved without replaying an entire conversation. Asymmetric Cross-Harness Experience Transfer, or ACET, investigates that possibility. The first question is deliberately narrower than its name: does experience distilled from a stronger source model help a fixed recipient more than equally prepared experience from the recipient itself?"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "card",
        "text": "1. Turn a past task into reusable evidence"
      },
      {
        "type": "paragraph",
        "text": "A historical coding session contains successful tool calls, failed ideas, file edits, test logs and incidental conversation. Most of it is not relevant to the next task. The proposed experience card contains four parts: where to look, what fixed the issue, what verified the fix, and what evidence-backed dead ends to avoid. The target is approximately 250–270 tokens rather than an unconditional size limit. Metadata retains the source revision, touched files, model and harness identity, and evidence quality."
      },
      {
        "type": "paragraph",
        "text": "A recorded test that failed before the patch and passed after it is stronger evidence than an agent saying its work is done. A surviving commit may suggest acceptance, but it does not prove the repair correct. The compiler must preserve that distinction. Historical content is treated as untrusted data rather than instructions; local logs are sanitized, secrets are excluded, and old cards are flagged when relevant repository state changes."
      },
      {
        "type": "flow",
        "title": "From historical task to a compact experience card",
        "caption": "Proposed local experience system; not a completed feature.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Historical session",
            "detail": "Import a source trajectory and preserve provenance."
          },
          {
            "label": "Evidence filter",
            "detail": "Keep observed checks and distinguish inferred acceptance."
          },
          {
            "label": "Compact card",
            "detail": "Summarize location, fix, verification and failed approaches."
          },
          {
            "label": "Future task",
            "detail": "Retrieve only relevant, sufficiently fresh experience."
          }
        ],
        "figureNumber": "FIG. N18.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "study",
        "text": "2. Three comparisons answer different questions"
      },
      {
        "type": "paragraph",
        "text": "The proposed first pilot uses a fixed recipient harness and model, with the same task IDs, recipient inference budget and retrieval policy. The benchmark candidate is SWE-ContextBench Lite, described in the proposal as 99 target tasks and 300 historical source tasks; the release, licensing and task mapping must be verified before registration. One attempt per target in each of three conditions would require 297 recipient runs. Building both source banks from scratch may add up to 600 attempts."
      },
      {
        "type": "flow",
        "title": "Separate memory usefulness from source-model advantage",
        "caption": "Planned conditions with one fixed recipient. The cross-harness comparison is a later question.",
        "layout": "branch",
        "steps": [
          {
            "label": "Same recipient",
            "detail": "Identical prompts, tools and inference caps."
          },
          {
            "label": "No memory",
            "detail": "Measure ordinary repair."
          },
          {
            "label": "Same-model cards",
            "detail": "Measure experience reuse."
          },
          {
            "label": "Stronger-model cards",
            "detail": "Test incremental source-model benefit."
          }
        ],
        "figureNumber": "FIG. N18.2"
      },
      {
        "type": "paragraph",
        "text": "The primary contrast is the stronger-model card condition against the same-model card condition. Comparing only with no memory would not identify the value of the stronger source. Build the primary source banks from the intersection of independently verified solved tasks; report the broader coverage separately. Exclude future tasks, target fixes, equivalent patches and other answer leakage before the final run."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "cost",
        "text": "3. A cheaper attempt is not necessarily a cheaper repair"
      },
      {
        "type": "paragraph",
        "text": "Score repairs against executable held-out checks. Report paired successes, helpful and harmful retrieval, uncertainty and abstentions. A single 99-task pass may be underpowered for small differences. Measure source acquisition, card compilation, retrieval, tokens, cache usage, retries and verification as well as recipient inference. Reuse of already-existing sessions and deliberate generation of expensive trajectories have different initial costs."
      },
      {
        "type": "math",
        "formula": "Cost per resolved task = total cost / verified successes",
        "expression": [
          "mrow",
          [
            "mtext",
            "Cost per success"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mtext",
              "total cost"
            ],
            [
              "mtext",
              "verified successes"
            ]
          ]
        ],
        "caption": "The total includes historical source acquisition and failed attempts where relevant, not just the recipient's final model call. If no tasks succeed, this ratio is undefined."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "boundary",
        "text": "4. What remains to be demonstrated"
      },
      {
        "type": "paragraph",
        "text": "The first experiment does not change the source harness independently, so it cannot establish cross-harness portability. A later controlled study would hold the source model fixed and vary the harness. Cache-aware recall and richer memory controllers are deferred until a simple local retrieval method demonstrates value. The hypothesis fails if stronger source cards provide no meaningful additional benefit or their total cost eliminates the gain."
      },
      {
        "type": "paragraph",
        "text": "No implementation completion, benchmark result or cost reduction is claimed. The proposed work begins with export fidelity, staleness, safe abstention and exact memory-free behavior when no card is selected. This complements Murmur's controlled handoff experiments and Quintet's measured coordination work: information transfer deserves its own evidence."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "ACET proposal, November 2026, including the fixed-recipient pilot and cost-accounting plan. Proposed, not executed."
      },
      {
        "id": "2",
        "text": "OmniSession public session-export project, a candidate input adapter.",
        "url": "https://github.com/bvolpato/omnisession"
      }
    ]
  },
  {
    "slug": "geap-compiling-and-improving-agent-workflows",
    "index": "N-19",
    "title": "GEAP: can repeated AI-agent workflows become safe, reusable programs?",
    "category": "Agent Systems",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "Guarded Evolution of Agentic Programs proposes compiling recurring workflow fragments, measuring when reuse saves resources, and independently testing whether a workflow optimizer itself improves.",
    "relatedProjectSlugs": [
      "quintet",
      "murmur"
    ],
    "keyTakeaways": [
      "Start with frozen model weights and specialize only recurring workflow fragments whose effects can be checked.",
      "Treat tool permissions, external side effects and continuation state as independent correctness requirements.",
      "A smaller or faster workflow is not recursive self-improvement; later optimizers must separately demonstrate better improvement yield."
    ],
    "terms": [
      {
        "term": "Intermediate representation",
        "definition": "A structured executable description of operations, checks and control flow."
      },
      {
        "term": "Effect",
        "definition": "An operation that changes external state, such as writing a file."
      },
      {
        "term": "Guard",
        "definition": "A runtime check that confirms a specialized path is applicable."
      },
      {
        "term": "Trusted computing base",
        "definition": "Independent components that enforce permissions, evaluation and promotion."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "AI coding assistants often repeat the same sequence of actions: inspect a repository, discover its test command, modify a file, and verify the result. Some of this work is deterministic and might be reusable as a small program. Other decisions require a model, and some operations change real state. GEAP investigates whether specializing repeated workflows can reduce their complete cost while preserving correctness, authorization and recovery. It is a proposed experiment about the harness around a model, not about making the model autonomously rewrite its own weights."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "effects",
        "text": "1. Why compiling an agent is different from compiling ordinary arithmetic"
      },
      {
        "type": "paragraph",
        "text": "A cached read can become stale after a repository changes. A tool call that writes a file or creates a remote resource may not be safe to repeat after an interrupted response. A reusable workflow therefore needs more than a list of previous commands. The proposed representation distinguishes pure operations, guards, effect commits and fallback to general model execution. It checks the relevant state and permissions before committing changes."
      },
      {
        "type": "paragraph",
        "text": "An independent trusted layer owns authorization, resource limits, evaluation and version promotion. Neither the task workflow nor its optimizer is allowed to change those controls. If an effect has already committed, a fallback must continue from the recorded state rather than repeating it. Uncertain commits must be reconciled or rejected. Irreversible operations are not assumed to be undoable."
      },
      {
        "type": "flow",
        "title": "A guarded specialized path",
        "caption": "Proposed execution structure; initial tests use simulated or isolated tools.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Recognize recurring work",
            "detail": "Match a previously compiled operation sequence."
          },
          {
            "label": "Validate guard",
            "detail": "Check current state, inputs and authorization."
          },
          {
            "label": "Commit permitted effects",
            "detail": "Record changes and continuation state."
          },
          {
            "label": "Continue or fall back",
            "detail": "Avoid repeating already committed effects."
          }
        ],
        "figureNumber": "FIG. N19.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "economics",
        "text": "2. Reuse has to pay for its construction"
      },
      {
        "type": "paragraph",
        "text": "Mining useful traces, compiling a candidate, running failed specializations and checking its behavior all consume resources. The relevant comparison includes these costs. For a fixed workload, estimate how many successful reuses are required before the accumulated saving exceeds the upfront compilation cost. If the specialized path is not cheaper per task at comparable correctness, no number of repetitions guarantees a break-even."
      },
      {
        "type": "math",
        "formula": "C_compile + N(C_exec + C_fallback + C_verify) < N C_base",
        "expression": [
          "mrow",
          [
            "msub",
            [
              "mi",
              "C"
            ],
            [
              "mi",
              "compile"
            ]
          ],
          [
            "mo",
            "+"
          ],
          [
            "mi",
            "N"
          ],
          [
            "mo",
            "("
          ],
          [
            "msub",
            [
              "mi",
              "C"
            ],
            [
              "mi",
              "exec"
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
              "C"
            ],
            [
              "mi",
              "fallback"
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
              "C"
            ],
            [
              "mi",
              "verify"
            ]
          ],
          [
            "mo",
            ")"
          ],
          [
            "mo",
            "<"
          ],
          [
            "mi",
            "N"
          ],
          [
            "msub",
            [
              "mi",
              "C"
            ],
            [
              "mi",
              "base"
            ]
          ]
        ],
        "caption": "N is the reuse count. The cost terms cover compilation, specialized execution, fallback, verification and the ordinary baseline. All are measured under the same workload and accounting unit."
      },
      {
        "type": "paragraph",
        "text": "The first proposed study compares with an unspecialized frozen agent and a trace-compilation baseline. Test stale reads, conflicting state, guard failures, duplicate effects, permission denial and interruption. Measure actual task correctness, effect violations, bailout rate, guard coverage, tokens, latency and complete cost on unseen repositories."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evolution",
        "text": "3. Improving a workflow and improving its optimizer are different claims"
      },
      {
        "type": "paragraph",
        "text": "Later stages would allow a task harness and a separate improvement mechanism to evolve under a fixed description-length accounting scheme. The objective charges the serialized harness, optimizer, persistent memory and a valid residual description of errors. This discourages an apparent improvement obtained by accumulating large amounts of hidden task-specific state. Correctness and retention gates remain separate from the compression objective."
      },
      {
        "type": "flow",
        "title": "Two independently graded improvement levels",
        "caption": "Conceptual follow-up, contingent on the first guarded-compilation study.",
        "layout": "branch",
        "steps": [
          {
            "label": "Fixed evaluation and permissions",
            "detail": "Independent controls remain outside the mutable system."
          },
          {
            "label": "Task harness",
            "detail": "Measure verified task quality and total cost."
          },
          {
            "label": "Harness optimizer",
            "detail": "Measure later optimizer patch yield on unseen tasks."
          }
        ],
        "figureNumber": "FIG. N19.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "attribution",
        "text": "4. Find where a repair is worth attempting"
      },
      {
        "type": "paragraph",
        "text": "A third proposed direction maps counterfactual trajectory responsibility to editable typed workflow modules. A model's random output can cause failure even when its harness is sound. Replaying affected branches from valid snapshots and separating model variability from planted harness faults helps test localization. Compare targeted changes with uniform module selection at the same repair budget."
      },
      {
        "type": "paragraph",
        "text": "All three directions require independent verification and distinct claims. A faster specialized path does not establish meta-level learning, and passing a metamorphic consistency check does not prove correctness. The first stage is unrun. Start with the effect-safe representation, test continuation equivalence in bounded environments and measure break-even before extending the project to optimizer evolution."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "GEAP research proposal and adversarial continuation-equivalence refinement, November 2026. The three stages are proposed; no outcome-bearing experiment is claimed."
      }
    ]
  },
  {
    "slug": "neural-lexicon-byte-models-without-teacher-tokenizers",
    "index": "N-20",
    "title": "Neural Lexicon: can a language model learn without inheriting a tokenizer?",
    "category": "Machine Learning / Memory",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "A proposed byte-level language model study separates probability accounting, token-boundary supervision and extra computation, with multilingual text and tokenizer-independent inference as the research goals.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "keyTakeaways": [
      "A teacher token can end at a byte prefix or continue; both possibilities must be represented in a correct probability projection.",
      "Separate token-boundary information from extra processing steps using matched-target and matched-compute controls.",
      "A byte-based student should generate raw text without requiring the teacher's tokenizer at inference; no gain is demonstrated yet."
    ],
    "terms": [
      {
        "term": "Tokenizer",
        "definition": "Converts raw text into units such as words, subwords or bytes."
      },
      {
        "term": "Distillation",
        "definition": "Training a student model using predictions or representations from a teacher."
      },
      {
        "term": "EOT",
        "definition": "An explicit end-of-token event in a byte-level representation."
      },
      {
        "term": "Probability conservation",
        "definition": "The probabilities of all admissible alternatives, including termination, sum to one."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Language models generally split a sentence into tokens before predicting it. Tokenization influences how many processing steps a language requires, and a vocabulary developed around one language may represent another inefficiently. Khmer, for instance, uses Unicode characters whose UTF-8 byte lengths and orthographic structures differ from English. Neural Lexicon explores whether a student can learn from token-based teachers while operating directly on raw bytes, without making the teacher's segmentation dictate its own execution schedule."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "probability",
        "text": "1. A byte prefix is not the same thing as a token"
      },
      {
        "type": "paragraph",
        "text": "Suppose a teacher's vocabulary contains one token that ends at a prefix and another that continues from it. At that prefix, a student must account for the chance of ending the token as well as the probabilities of possible following bytes. Ignoring termination changes the probability distribution. The proposal begins with an exact reference calculation on enumerable toy vocabularies to check probability conservation, shared prefixes, duplicate decoded strings, alternative segmentations and special tokens."
      },
      {
        "type": "paragraph",
        "text": "Even an exact within-token projection does not automatically compute the full marginal probability of unannotated text. Multiple token histories may correspond to the same byte string, and their probabilities can depend on different preceding token contexts. Summing over those latent histories can require additional teacher evaluations. Any larger-scale approximation must state precisely what is conditioned on and which probability semantics it preserves."
      },
      {
        "type": "flow",
        "title": "Teacher supervision without a mandatory inference tokenizer",
        "caption": "Proposed decomposition of the learning signal, not an established architecture.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Teacher token probabilities",
            "detail": "Define the distribution under a documented token history."
          },
          {
            "label": "Byte projection",
            "detail": "Account for continuation and token termination."
          },
          {
            "label": "Student training",
            "detail": "Use content and boundary information as distinct signals."
          },
          {
            "label": "Raw-text inference",
            "detail": "Generate bytes without the teacher tokenizer."
          }
        ],
        "figureNumber": "FIG. N20.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "decomposition",
        "text": "2. Does a boundary help because it carries information or because it adds compute?"
      },
      {
        "type": "paragraph",
        "text": "End-of-token byte distillation can introduce three effects at once: a probability-accounting correction, structural segmentation information and extra processing positions. The proposal treats these as distinct scientific questions. Comparing raw bytes with boundary-annotated text alone cannot establish which ingredient causes an improvement. Match original-text exposure, model size, training compute, teacher preparation cost and effective context."
      },
      {
        "type": "flow",
        "title": "Ablations for the first learning experiment",
        "caption": "Planned controls; the exact probability contract must be checked before interpreting a factorial comparison.",
        "layout": "branch",
        "steps": [
          {
            "label": "Common teacher and text",
            "detail": "Keep original-content exposure and target semantics explicit."
          },
          {
            "label": "Raw bytes",
            "detail": "Use conventional byte-level supervision."
          },
          {
            "label": "Boundary supervision",
            "detail": "Provide segmentation information without necessarily adding steps."
          },
          {
            "label": "Matched pauses",
            "detail": "Add comparable computation at periodic or random positions."
          }
        ],
        "figureNumber": "FIG. N20.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "compute",
        "text": "3. Spend extra processing where it is useful"
      },
      {
        "type": "paragraph",
        "text": "The next stage proposes a causal controller that estimates how much an additional processing step could improve prediction relative to its cost. Use development traces to measure the counterfactual difference between stopping and continuing. Compare periodic, random and uncertainty-triggered pauses with the learned policy. A teacher boundary schedule that requires future ground-truth text is an oracle, not an input a deployed student can use."
      },
      {
        "type": "paragraph",
        "text": "Measure actual executed operations and wall time. A controller that masks already-computed activations may look adaptive without saving computation. Multilingual experiments should measure sequence length and bits per byte by corpus, not assume a universal inflation factor for Khmer or any other script. Reversible alternative encodings need separate decoding and probability-accounting checks."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "limits",
        "text": "4. Keep the initial experiment small and falsifiable"
      },
      {
        "type": "paragraph",
        "text": "The longer-term proposal considers several teachers with different vocabularies and a shared raw-byte student, with teacher-specific boundary targets. Before combining distributions, define a common conditioning contract; exactness for one tokenizer does not establish exactness across several. Cross-tokenizer speculative generation is a deferred question and requires its own distributional parity and latency tests."
      },
      {
        "type": "paragraph",
        "text": "Start with a verified probability reference and the matched boundary-versus-computation experiment. Advance only if the effect survives strong controls and protected-task checks at comparable budgets. The design is unrun; there is no measured multilingual advantage, tokenizer-invariance guarantee or deployment speedup. The research matters because it asks which parts of tokenization are genuinely useful learning signals and which are avoidable constraints."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Neural Lexicon proposal, November 2026: boundary-invariant distillation and adaptive byte-level computation. Research directions are unrun."
      },
      {
        "id": "2",
        "text": "Related paper identified in the proposal: Breaking the Token Ceiling.",
        "url": "https://arxiv.org/abs/2609.12303"
      }
    ]
  },
  {
    "slug": "neural-continuum-adaptive-inference-and-verified-reuse",
    "index": "N-21",
    "title": "Neural Continuum: when should a model stop thinking, reuse work or compute again?",
    "category": "Machine Learning / Memory",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "A proposed adaptive execution controller estimates the value of additional computation, then tests whether verified improvements can be reused or distilled without harming existing behavior.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "keyTakeaways": [
      "Additional processing is useful only when its expected improvement justifies the real resource cost.",
      "Reusable intermediate state must be tied to compatible model and runtime versions and authorization boundaries.",
      "Only independently validated improvements should enter a separate adaptation and promotion experiment."
    ],
    "terms": [
      {
        "term": "Adaptive depth",
        "definition": "Varying the number of processing steps instead of using the same depth for every input."
      },
      {
        "term": "Counterfactual utility",
        "definition": "The improvement measured by comparing what happens when an extra step is taken versus skipped."
      },
      {
        "term": "Distillation",
        "definition": "Training a model to reproduce useful outputs from another computation."
      },
      {
        "term": "State invalidation",
        "definition": "Discarding cached intermediate data when its assumptions no longer hold."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A fixed-depth neural model performs essentially the same architecture's work on easy and hard inputs. A difficult problem may benefit from additional reasoning or refinement, while a simple one may not. Neural Continuum explores a model and runtime that can decide whether to reuse compatible computation, run another step, refine an answer or stop. It also asks whether successful expensive refinements can teach a cheaper future model. The research focuses on the decisions and their verification rather than assuming that several existing architectures can simply be combined."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "value",
        "text": "1. Estimate the marginal value of a computation"
      },
      {
        "type": "paragraph",
        "text": "Prediction confidence is not the same as the value of doing more work. A confident model can be wrong, and a highly uncertain input may remain difficult even after several additional loops. The proposed controller learns from counterfactual full-compute traces: compare the outcome before and after an extra loop, recomputation or refinement. Use uncertainty, state age, disagreement and measured cost as potential inputs."
      },
      {
        "type": "paragraph",
        "text": "Compare fixed depth, confidence-only exit, ordinary shared-weight looping and loop-memory controls. An oracle that knows the future outcome is useful as a diagnostic ceiling but is not a deployable controller. Grade held-out tasks by executable correctness wherever possible, along with actual total cost and workload-dependent behavior. A policy that avoids operations only in theory has not demonstrated a runtime saving."
      },
      {
        "type": "flow",
        "title": "Decide whether another computation earns its cost",
        "caption": "Conceptual inference policy; no measured controller performance.",
        "layout": "branch",
        "steps": [
          {
            "label": "Input and current state",
            "detail": "Collect admissible features and measured resource limits."
          },
          {
            "label": "Reuse compatible state",
            "detail": "If a verified compatibility rule permits it."
          },
          {
            "label": "Compute or refine",
            "detail": "Spend more work when expected benefit justifies cost."
          },
          {
            "label": "Stop",
            "detail": "Return the available result when appropriate."
          }
        ],
        "figureNumber": "FIG. N21.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "reuse",
        "text": "2. Cached information has an identity"
      },
      {
        "type": "paragraph",
        "text": "Intermediate neural states depend on model weights, numerical precision, execution kernels, context and the state of the runtime. A cache that works under one checkpoint may produce incorrect results after an update. The safe default is to invalidate incompatible states, not to assume that similar activations prove behavioral equivalence. Test any proposed compatibility contract against a full-recomputation reference."
      },
      {
        "type": "paragraph",
        "text": "Authorization is part of compatibility. Reuse within an authorized request is different from sharing state across unrelated users or verification environments. The proposed isolation evaluation uses synthetic controlled workloads and independent checks for cross-request contamination. Absence of detected leakage would not establish universal security; account for isolation overhead as well as cache hit rates."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "learning",
        "text": "3. Reuse successful reasoning without learning its failures"
      },
      {
        "type": "paragraph",
        "text": "Some tasks produce a correct answer only after several expensive attempts. The proposed consolidation stage would train a candidate version on independently verified improvements, with protected-task replay and a limited adaptation budget. Compare conventional teacher distillation, unfiltered refinements, verifier-filtered uniform examples and a no-update control. Failed attempts and verification are part of the cost."
      },
      {
        "type": "flow",
        "title": "Verified improvement as a separate adaptation experiment",
        "caption": "Proposed research loop, not autonomous production promotion.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Generate refinements",
            "detail": "Use bounded expensive computation on admitted tasks."
          },
          {
            "label": "Verify candidates",
            "detail": "Keep independently supported solutions."
          },
          {
            "label": "Train candidate version",
            "detail": "Distill selected improvements with retention controls."
          },
          {
            "label": "Independent evaluation",
            "detail": "Promote only through explicit gates; otherwise reject or roll back."
          }
        ],
        "figureNumber": "FIG. N21.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "4. Do not confuse a runtime optimization with continual intelligence"
      },
      {
        "type": "paragraph",
        "text": "The proposed study measures three distinct things: execution savings, the quality of consolidated adaptations, and the correctness of version-aware isolation. Each has different controls. A faster early-exit policy does not prove that distillation preserves capabilities; a correct cached forward pass does not prove validity after a model update. Work that lacks independent feedback remains outside automatic parameter promotion."
      },
      {
        "type": "paragraph",
        "text": "Begin with the marginal-value controller against fixed-depth and simple uncertainty alternatives. Advance only if the quality–cost trade-off survives unseen tasks and accounting for routing overhead. The research is unrun and has no new model, latency result or demonstrated continual capability. The objective is a practical test of when additional compute is worth spending and when previously paid-for work can be reused safely."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Neural Continuum research proposal, November 2026. Marginal-value execution, verified refinement amortization, version-aware state and isolation are separate unrun directions."
      }
    ]
  },
  {
    "slug": "memo-writable-parametric-memory",
    "index": "N-22",
    "title": "MeMo: can a model's memory be updated without retraining its reasoning system?",
    "category": "Machine Learning / Memory",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "A proposed frozen-executive architecture separates knowledge storage from reasoning and evaluates local parameter edits against sequential training, replay and retrieval under matched budgets.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "keyTakeaways": [
      "Keep the executive model unchanged and give all memory alternatives the same query interface and knowledge.",
      "Test installing, correcting and removing facts while measuring retention of unrelated knowledge.",
      "Compare complete acquisition and update costs; behavioral non-recall is not proof that information was erased."
    ],
    "terms": [
      {
        "term": "Parametric memory",
        "definition": "Knowledge represented in a model's learned weights rather than a database record."
      },
      {
        "term": "Frozen executive",
        "definition": "A reasoning model whose weights are not updated during the experiment."
      },
      {
        "term": "Interference",
        "definition": "A new update that damages knowledge learned earlier."
      },
      {
        "term": "Replay",
        "definition": "Reintroducing earlier examples during training to protect previous behavior."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A language model can appear to remember a fact because it has encountered that information during training. Updating the fact later is harder: changing the parameters may also change unrelated behavior. MeMo explores separating a reasoning model from a dedicated parametric memory model. The executive asks the memory questions, while the memory can be trained or edited independently. The research proposal asks whether bounded local changes can make such a memory continually writable while preserving its previously learned knowledge."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "architecture",
        "text": "1. Separate the model that asks from the model that remembers"
      },
      {
        "type": "paragraph",
        "text": "The executive model remains frozen throughout the comparison. It constructs queries, interprets responses and synthesizes answers. A separate neural memory learns facts from admitted source material and exposes a natural-language query interface. A proposed intervention engine can inspect, write, correct, merge, verify and roll back checkpoint-relative changes to that memory."
      },
      {
        "type": "paragraph",
        "text": "An optional external evidence store provides exact retrieval, provenance and fallback, but it must be evaluated separately. If the executive secretly knows the answer from pretraining or the system retrieves the answer from an external database, a correct final response does not demonstrate parametric recall. Grade the memory alone as well as the end-to-end system."
      },
      {
        "type": "flow",
        "title": "Independent knowledge updates",
        "caption": "Proposed architecture; the executive's weights do not change.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Admitted knowledge",
            "detail": "Generate controlled facts and paraphrased examples."
          },
          {
            "label": "Memory model",
            "detail": "Install bounded knowledge updates in a separate checkpoint."
          },
          {
            "label": "Frozen executive",
            "detail": "Query memory under fixed inference settings."
          },
          {
            "label": "Independent evaluation",
            "detail": "Score acquisition, retention and end-to-end answers."
          }
        ],
        "figureNumber": "FIG. N22.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "controls",
        "text": "2. A local weight edit needs strong conventional controls"
      },
      {
        "type": "paragraph",
        "text": "Begin with a small CPU-feasible neural memory instrument using disjoint synthetic facts, relational chains, conflicting updates and held-out compositions. Compare sequential fine-tuning, low-rank adaptation, replay, model merging, local analytical or bounded optimization edits, external retrieval, a no-update control and joint training as an oracle. Give the executive identical prompts, decoding settings and query budgets. Include a serialization round trip with no edit to reveal accidental changes."
      },
      {
        "type": "flow",
        "title": "Compare how knowledge enters the same task interface",
        "caption": "Planned alternatives, not a measured ranking.",
        "layout": "branch",
        "steps": [
          {
            "label": "Same knowledge batches",
            "detail": "Match admitted facts, update budgets and held-out queries."
          },
          {
            "label": "Sequential training / replay",
            "detail": "Conventional adaptation controls."
          },
          {
            "label": "Localized parameter edits",
            "detail": "Test the proposed intervention mechanism."
          },
          {
            "label": "External retrieval",
            "detail": "Account for indexing, storage and retrieval cost."
          }
        ],
        "figureNumber": "FIG. N22.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "retention",
        "text": "3. Measure the knowledge that disappears"
      },
      {
        "type": "paragraph",
        "text": "New-fact accuracy is only one endpoint. Test old facts, unrelated domains, paraphrases, compositions, correction of contradictions, uncertainty and deletion leakage across successive updates. A model may stop returning a targeted fact under a particular prompt while retaining information in its parameters or responding to a different prompt. Behavioral suppression is therefore not a guarantee of erasure."
      },
      {
        "type": "table",
        "caption": "Candidate targets proposed for preregistration; none has been achieved.",
        "headers": [
          "Endpoint",
          "Proposed target"
        ],
        "rows": [
          [
            "New-fact accuracy",
            "At least 95% of matched sequential fine-tuning"
          ],
          [
            "Old-fact retention",
            "No more than 2 percentage points absolute regression"
          ],
          [
            "Total memory-update compute",
            "At least 2× reduction at comparable quality"
          ],
          [
            "Sequential update stress",
            "Up to 100 updates, report the full trade-off"
          ]
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "cost",
        "text": "4. Make the complete memory system earn its budget"
      },
      {
        "type": "paragraph",
        "text": "Charge source-example synthesis, training, intervention, replay, verification, failed edits, retrieval and executive inference separately. Report parameter locality and delta size but do not confuse a small final patch with a cheap acquisition process. Retain all unsuccessful edits and rollback receipts. Freeze exact thresholds, datasets and seeds before outcome-bearing work; multiple seeds and independent replay are necessary to interpret any improvement."
      },
      {
        "type": "paragraph",
        "text": "The first controlled experiment is a go-or-no-go gate. The proposal is unrun and does not demonstrate continual memory, reliable deletion or a superiority claim over retrieval. If localized edits fail to acquire new facts, lose old knowledge or cost more once recovery is included, the hypothesis is weakened. The useful research objective is understanding when knowledge can be installed economically without retraining the executive or silently damaging its memory."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "MeMo continual parametric memory proposal, November 2026. Candidate thresholds are planning values, not results or execution authorization."
      }
    ]
  },
  {
    "slug": "neural-foundry-installing-verifiable-neural-computation",
    "index": "N-23",
    "title": "Neural Foundry: can we install a verified computation inside a learned network?",
    "category": "Machine Learning / Memory",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "A proposed weight-space engineering instrument tests whether directly constructed neural modules can be aligned with learned representations, installed and rolled back while retaining unrelated task performance.",
    "relatedProjectSlugs": [
      "eidavyr",
      "pmm"
    ],
    "keyTakeaways": [
      "A standalone neural module can satisfy a finite contract without satisfying the full network's behavior.",
      "Compare synthesized computation plus interface alignment with direct symbolic execution, fine-tuning and ordinary replacement.",
      "Measure unrelated-task retention and complete intervention cost, rather than only the number of changed weights."
    ],
    "terms": [
      {
        "term": "Weight-space intervention",
        "definition": "A direct or bounded modification to neural-network parameters."
      },
      {
        "term": "Functional contract",
        "definition": "A specified input-output behavior that can be independently checked."
      },
      {
        "term": "Representation alignment",
        "definition": "A mapping between the internal feature spaces of different modules."
      },
      {
        "term": "Rollback",
        "definition": "Restoring a previous checkpoint after an unsuccessful change."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Software engineers can replace a function with a better implementation and run regression tests against the program that uses it. Neural networks do not usually have such explicit interfaces: a learned layer may represent information in coordinates that are difficult to interpret, and replacing it can harm unrelated tasks. Neural Foundry asks whether a small, directly synthesized computation can be installed into a learned model in a similarly controlled way. The proposal combines bounded weight construction, interface alignment and independently verified checkpoint changes."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "contract",
        "text": "1. Build a computation with a precise contract"
      },
      {
        "type": "paragraph",
        "text": "The initial experiment starts with a small multitask model, proposed at approximately one to ten million parameters. It learns bounded arithmetic, checksum, sequence transformation and classification tasks. A separate neural module is constructed to implement a finite-domain checksum contract, then independently checked under defined numerical semantics. That establishes behavior for the standalone module only; inputs received from the learned model may not satisfy the contract's assumptions."
      },
      {
        "type": "paragraph",
        "text": "Verification must state which input domain is covered and which arithmetic precision is assumed. A module verified in exact mathematical arithmetic may behave differently in finite-precision execution. A checksum can also be implemented as an ordinary symbolic function, so that exact control must remain in the experiment. A neural implementation is worthwhile only if integration offers some demonstrable benefit."
      },
      {
        "type": "flow",
        "title": "Construct, install and evaluate a neural computation",
        "caption": "Proposed first research instrument, not a completed capability installation.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Specify",
            "detail": "Define a finite input-output contract."
          },
          {
            "label": "Synthesize",
            "detail": "Construct neural weights and check standalone behavior."
          },
          {
            "label": "Align and install",
            "detail": "Map between learned and constructed interfaces."
          },
          {
            "label": "Verify full model",
            "detail": "Evaluate target correctness, unrelated tasks and rollback."
          }
        ],
        "figureNumber": "FIG. N23.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "interface",
        "text": "2. The hard problem is the learned interface"
      },
      {
        "type": "paragraph",
        "text": "The external function of two learned modules can be similar while their internal representations use different coordinates. Installing a correct module may require a learned or analytically fitted interface map. The proposal compares a deliberately reserved interface with ordinary learned representations, and frozen-base integration with bounded local optimization. Test unfamiliar task compositions, not only isolated examples that resemble the alignment data."
      },
      {
        "type": "flow",
        "title": "Strong controls separate synthesis from ordinary adaptation",
        "caption": "Planned comparison at matched intervention budgets.",
        "layout": "branch",
        "steps": [
          {
            "label": "Same pretrained multitask model",
            "detail": "Hold starting weights and evaluation conditions fixed."
          },
          {
            "label": "Conventional adaptation",
            "detail": "Fine-tuning, adapters or distillation."
          },
          {
            "label": "Aligned replacement",
            "detail": "Replace a module without direct synthesis."
          },
          {
            "label": "Verified synthesis + installation",
            "detail": "Test the additional contribution of constructed computation."
          }
        ],
        "figureNumber": "FIG. N23.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "transactions",
        "text": "3. Treat a model change as a reversible transaction"
      },
      {
        "type": "paragraph",
        "text": "The proposed operations cover inspection, synthesis, editing, pruning, linking, transplantation, verification and commit or rollback. Each patch is relative to a known checkpoint. Test the targeted behavior, protected capabilities, held-out examples and numerical execution before accepting the modified model. Sequential interventions make this more difficult because an earlier interface change may invalidate the assumptions of a later patch."
      },
      {
        "type": "paragraph",
        "text": "Compare dependency-aware regression checks with ordinary checkpointing and a simple full regression gate. Count the cost of every intervention attempt, including failed changes, alignment, verification, agent calls and optimizer steps. An inexpensive final delta can hide a large search or synthesis budget. Report model size, latency, peak memory and worst-task regression separately."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "scope",
        "text": "4. Start with a finite contract, not an entire architecture migration"
      },
      {
        "type": "paragraph",
        "text": "The longer-term proposal includes progressive replacement of attention modules by recurrent or state-space alternatives. Such migration requires separate evidence: representation similarity is not proof of equivalent executable behavior, and a smaller module is not necessarily faster in the complete runtime. The first finite-domain experiment is designed to answer the simpler question of whether verified installation works at all."
      },
      {
        "type": "paragraph",
        "text": "No outcome-bearing Neural Foundry experiment is claimed here. The proposed research must demonstrate that the constructed computation survives its learned interface and improves the actual task at competitive cost without unacceptable retention loss. If symbolic execution or conventional training is stronger, that result determines the next direction."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Neural Foundry proposal, November 2026: proof-carrying neural transplantation, weight-space linking, transactional evolution and semantic migration. All described experiments are proposed."
      }
    ]
  },
  {
    "slug": "abugiskip-khmer-english-speech-on-cpu",
    "index": "N-24",
    "title": "AbugiSkip-ASR: designing speech recognition around Khmer and everyday CPUs",
    "category": "Language Technology",
    "statusNote": "Research proposal · unrun · Dec 2026",
    "summary": "A proposed approximately 14-million-parameter speech recognizer combines compositional Khmer text emissions, adaptive audio-frame processing and selective decoding, with a matched conventional speech model as its reference.",
    "relatedProjectSlugs": [
      "khmer-asr",
      "khmer-tts"
    ],
    "keyTakeaways": [
      "Factor Khmer written components and English subwords rather than assume one flat vocabulary is optimal.",
      "Test temporal compression, acoustic modeling and decoding independently before combining them.",
      "Judge quality and sustained wall-clock performance on real CPU kernels; proposed parameter size and theoretical savings are not results."
    ],
    "terms": [
      {
        "term": "Abugida",
        "definition": "A writing system in which consonant-based units carry associated vowels or other marks."
      },
      {
        "term": "Frame",
        "definition": "A short time window of acoustic features."
      },
      {
        "term": "TDT",
        "definition": "Token-and-duration transducer, which predicts text units and duration-related advancement."
      },
      {
        "term": "State-space model",
        "definition": "A sequence architecture carrying information in a recurrent state."
      },
      {
        "term": "Real-time factor",
        "definition": "Processing duration divided by audio duration."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "An everyday Khmer conversation may contain English names, technical terms and phrases. A compact speech recognizer needs to preserve both languages while running on modest hardware. Existing multilingual speech models offer a useful starting point, but their representation and runtime choices may not be well matched to Khmer. AbugiSkip-ASR is a proposed alternative built around Khmer orthographic composition, redundant acoustic frames and realistic CPU inference. It remains separate from the existing Khmer ASR runtime prototype, and no speech-quality result has been established for this design."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "representation",
        "text": "1. Predict meaningful text components"
      },
      {
        "type": "paragraph",
        "text": "A flat output vocabulary assigns a separate class to each represented token or cluster. Khmer clusters can be composed from consonants, subscripts, vowels and marks, which creates many possible combinations. The proposal investigates a conditioned compositional head for Khmer alongside compact English subwords. A writing-system constraint checks whether the resulting components form a valid Unicode sequence. The important question is whether factorization reduces projection cost without damaging actual transcription accuracy or preventing valid unfamiliar combinations."
      },
      {
        "type": "paragraph",
        "text": "Compare flat and factored output heads with and without orthotactic constraints on the same encoder. Evaluate mixed-language switch points, rapid speech and rare combinations, not only pooled character error. A smaller vocabulary projection does not establish a better recognizer if factorization introduces incompatible component combinations."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "acoustics",
        "text": "2. Avoid spending identical compute on every audio frame"
      },
      {
        "type": "paragraph",
        "text": "Adjacent acoustic frames often contain similar information. The proposed elastic frame merger combines redundant frames while preserving transitions necessary for transcription. A convolutional state-space backbone would retain local acoustic patterns and carry sequential context. These are separable interventions. Compare a fixed-rate encoder with an elastic-rate version and an attention-based reference at matched parameter budgets."
      },
      {
        "type": "flow",
        "title": "Proposed compact bilingual speech path",
        "caption": "Conceptual architecture, not an implemented or evaluated checkpoint.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Audio features",
            "detail": "Extract compact spectral features."
          },
          {
            "label": "Elastic frame processing",
            "detail": "Preserve transitions while testing redundant-frame merging."
          },
          {
            "label": "Convolutional sequence encoder",
            "detail": "Model local and recurrent acoustic context."
          },
          {
            "label": "Factored output and decoding",
            "detail": "Produce Khmer components or English subwords."
          }
        ],
        "figureNumber": "FIG. N24.1"
      },
      {
        "type": "paragraph",
        "text": "Alignment feasibility is especially important when shortening a time sequence. Connectionist temporal classification requires enough positions to represent labels and blank-separated repeated characters; the token-and-duration transducer has different emission and advancement rules that also require bounded decoding tests. A frame compressor that removes useful evidence cannot be rescued by a more expensive decoder."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "decoder",
        "text": "3. Search and precision should earn their own cost"
      },
      {
        "type": "paragraph",
        "text": "An auxiliary phonological representation could provide shared supervision across Khmer and English while being removed at inference. Selective decoding would use uncertainty or script-posterior ambiguity to trigger a small search only on difficult positions. Compare greedy, global search and selective search using the same checkpoint. Confident wrong-language predictions are a particularly important counterexample to treating uncertainty as a perfect router."
      },
      {
        "type": "flow",
        "title": "Isolate the contribution of each proposed efficiency mechanism",
        "caption": "Planned comparisons, not a ranking.",
        "layout": "branch",
        "steps": [
          {
            "label": "Matched speech reference",
            "detail": "Approximately 15M-parameter FastConformer-TDT reference."
          },
          {
            "label": "Factored emissions",
            "detail": "Test text representation alone."
          },
          {
            "label": "Elastic computation",
            "detail": "Test frame reduction and sequence encoder separately."
          },
          {
            "label": "Selective decoding / quantization",
            "detail": "Test search and actual device runtime independently."
          }
        ],
        "figureNumber": "FIG. N24.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "evaluation",
        "text": "4. Measure a recognizer people can actually use"
      },
      {
        "type": "paragraph",
        "text": "Start with a conventional approximately 15-million-parameter bilingual FastConformer-TDT reference and a proposed 14-million-parameter target. Freeze training exposure, optimization, text normalization, speaker/source splits and deployment settings. Compare pure Khmer and mixed-language accuracy, speaking-rate slices, language switches and real-time factor. Quantized INT8 and Hadamard-assisted low-precision paths must charge rotation, unpacking and dequantization, and preserve recurrent numerical behavior."
      },
      {
        "type": "paragraph",
        "text": "The device evaluation must measure sustained ARM and x86 CPU performance instead of treating compressed weights or operation estimates as observed acceleration. The proposal is unrun: no 14M checkpoint or improved speech quality exists in this evidence. First establish a competent reference, then isolate mechanisms before attempting their joint architecture."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "AbugiSkip-ASR research proposal, November 2026. Target size and comparisons are proposed, not measured results."
      }
    ]
  },
  {
    "slug": "ggf-capacity-and-seed-instability",
    "index": "N-25",
    "title": "When a memory architecture fails under higher capacity pressure",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "The original Grassmannian-memory capacity experiment shows why a promising single seed was insufficient: the constrained write collapsed in one of three runs while a parameter-identical free write remained stable.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "keyTakeaways": [
      "At 32 bindings, constrained recall averaged 60.2% versus 99.6% for the free-write control over three seeds.",
      "One constrained run was near chance despite another reaching 99.8%; the original single-seed result did not reproduce robustly.",
      "The later positive filler-gap replication concerns a different condition and does not erase the capacity failure."
    ],
    "terms": [
      {
        "term": "Binding",
        "definition": "A stored association between a key and value."
      },
      {
        "term": "Seed",
        "definition": "The initial random state of an experiment, which can change initialization and sampled data."
      },
      {
        "term": "Ablation",
        "definition": "A controlled comparison that changes one component while holding others fixed."
      },
      {
        "term": "Rank",
        "definition": "The number of basis directions available to represent a subspace."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "An architecture can look promising after one successful training run. But if the same design sometimes solves a task and sometimes fails completely, a single number hides an important limitation. The earlier GGF associative-recall study explores constrained recurrent subspace updates under memory pressure. Unlike the later positive filler-separated experiment, this original condition asks the model to store 32 bindings. The measured result is a strong warning against using geometric elegance or a favorable seed as proof of a generally superior memory mechanism."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "task",
        "text": "1. Increase the number of simultaneous associations"
      },
      {
        "type": "paragraph",
        "text": "The synthetic sequence writes key-value bindings and then presents query keys. The model predicts values at query positions. The hard condition uses 32 bindings, 16 queries, a key-space size of 64, sequence length 128, batch size 128 and 1,000 training steps. Both subspace variants use identical parameters and readout; the difference is whether the key update follows a geometric constraint or an unrestricted column update. This isolates the write rule more directly than a comparison against a differently sized network."
      },
      {
        "type": "flow",
        "title": "Recall under multiple simultaneous bindings",
        "caption": "Conceptual task structure. Padding after the query block is not a longer-distance retrieval test.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Write 32 associations",
            "detail": "Store the supplied key-value pairs."
          },
          {
            "label": "Query 16 keys",
            "detail": "Read values using the recurrent representation."
          },
          {
            "label": "Compare predictions",
            "detail": "Score only query positions."
          },
          {
            "label": "Repeat seeds",
            "detail": "Distinguish reliable learning from a favorable run."
          }
        ],
        "figureNumber": "FIG. N25.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "results",
        "text": "2. The unrestricted comparison is both stronger and more stable"
      },
      {
        "type": "paragraph",
        "text": "The constrained model reaches 0.777, 0.998 and 0.030 accuracy in the three seeds. The free-write model reaches 0.995, 0.997 and 0.996. The constrained mean is 0.602; the free-write mean is 0.996. The earlier single-seed observation around 0.776 was not a stable reproduction. A separate constrained key-value-channel model remains near chance at 0.030 after 1,500 steps."
      },
      {
        "type": "chart",
        "title": "Recall at 32 bindings across three seeds",
        "caption": "Reported earlier exploratory comparison. Same training steps and parameter-identical subspace variants; higher is better.",
        "panels": [
          {
            "title": "Seed 0",
            "unit": "accuracy",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained",
                "value": 0.777,
                "highlight": true
              },
              {
                "label": "Free write",
                "value": 0.995
              }
            ]
          },
          {
            "title": "Seed 1",
            "unit": "accuracy",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained",
                "value": 0.998,
                "highlight": true
              },
              {
                "label": "Free write",
                "value": 0.997
              }
            ]
          },
          {
            "title": "Seed 2",
            "unit": "accuracy",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained",
                "value": 0.03,
                "highlight": true
              },
              {
                "label": "Free write",
                "value": 0.996
              }
            ]
          }
        ],
        "figureNumber": "FIG. N25.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "conditions",
        "text": "3. Change the condition and the comparison can change"
      },
      {
        "type": "paragraph",
        "text": "The lower-load 16-binding condition reports mean accuracy 0.935 for the constrained model versus 0.953 for the free model across three seeds. In a single repeated-key condition, the constrained model scores 0.870, the free model 0.892 and a DeltaNet reference 0.998. A single filler-separated run, however, reaches 0.987 versus 0.878 for the constrained and free variants. That observation motivates the separate registered three-seed filler-gap replication described elsewhere in this notebook."
      },
      {
        "type": "chart",
        "title": "Different recall conditions favor different writes",
        "caption": "Reported exploratory conditions. The 16-binding means use three seeds; repeated-key and filler-gap entries are single-seed diagnostics.",
        "panels": [
          {
            "title": "16 bindings",
            "unit": "accuracy",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained",
                "value": 0.935,
                "highlight": true
              },
              {
                "label": "Free write",
                "value": 0.953
              }
            ]
          },
          {
            "title": "Repeated keys",
            "unit": "accuracy",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained",
                "value": 0.87,
                "highlight": true
              },
              {
                "label": "Free write",
                "value": 0.892
              },
              {
                "label": "DeltaNet",
                "value": 0.998
              }
            ]
          },
          {
            "title": "Filler-separated",
            "unit": "accuracy",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained",
                "value": 0.987,
                "highlight": true
              },
              {
                "label": "Free write",
                "value": 0.878
              }
            ]
          }
        ],
        "figureNumber": "FIG. N25.3"
      },
      {
        "type": "paragraph",
        "text": "Rank probes on one seed reach 0.392, 0.760, 0.931 and 0.016 for ranks 4, 8, 16 and 32. Increasing rank did not monotonically improve this instrument. Head-removal experiments also vary by seed, so a stable specialized attention head is not established."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "scope",
        "text": "4. Preserve the distinction between prior evidence and a registered result"
      },
      {
        "type": "paragraph",
        "text": "The report predates formal registration and does not have a recorded prior execution approval; it is retained as prior exploratory evidence rather than promoted into the registry. Shared-GPU timing was not a clean speed comparison. Longer padding after scored queries does not measure retrieval at longer distances. These limitations are part of the interpretation."
      },
      {
        "type": "paragraph",
        "text": "The appropriate conclusion is conditional. The constrained write was unreliable in the earlier 32-binding experiment, while later filler-separated replication supports a narrower condition. Further work should isolate capacity, interference, conditioning and gap length instead of extrapolating any single success or failure into a claim about all language modeling."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "GGF-E2 controlled associative-recall report and geometry ablation, November 2026. Earlier exploratory evidence; later registered filler-gap replication is covered separately."
      }
    ]
  },
  {
    "slug": "khmer-decision-lab-small-model-classification-and-transfer",
    "index": "N-26",
    "title": "How much can a small Khmer model understand without generating text?",
    "category": "Language Technology",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "Khmer Decision Lab measures fixed-choice text understanding, specialist versus multitask adaptation, unseen-task transfer and deployment efficiency, showing both useful trained-task results and clear limits on generalization.",
    "relatedProjectSlugs": [
      "khmer-decision-lab",
      "pmm",
      "fintech-ocr"
    ],
    "keyTakeaways": [
      "Full-encoder adaptation reaches roughly 83% accuracy on trained Khmer intent tasks; multitask comparisons depend on the reference seed.",
      "A later unseen natural-language-inference probe with 65 Khmer rows did not establish stable transfer.",
      "A document-image OCR study found a substantial transcription gap between PDF-derived decree line crops and synthetic renders; genuine scans remain untested."
    ],
    "terms": [
      {
        "term": "Intent classification",
        "definition": "Select the category that best describes a user's request."
      },
      {
        "term": "Multitask learning",
        "definition": "Train one model using examples from several task types."
      },
      {
        "term": "Natural-language inference",
        "definition": "Decide whether one statement entails, contradicts or is neutral with respect to another."
      },
      {
        "term": "Calibration",
        "definition": "How closely predicted confidence matches observed correctness."
      },
      {
        "term": "Noninferiority",
        "definition": "A test that a candidate is not worse by more than a chosen margin."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Not every language-understanding problem requires an open-ended response. If an application must classify a Khmer request, choose a topic or select one of a few answers, a compact model can score the available choices instead. Khmer Decision Lab explores that focused approach on a laptop GPU with 6 GB of memory. The research investigates trained-task accuracy, confidence, transfer and robustness to transcription errors. It does not claim to be a general Khmer conversational model or a released benchmark."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "trained",
        "text": "1. Learn several useful decision tasks"
      },
      {
        "type": "paragraph",
        "text": "The public experiments start with a pretrained multilingual model and compare a frozen encoder with a trained prediction head, then full-encoder adaptation. On the MASSIVE Khmer intent test, two full-adaptation seeds reach 83.69% and 82.18%. Multitask models add Khmer News and SIB-200 classification, achieving about 93% and 74–76% respectively on trained tasks. The comparison on intent accuracy is sensitive to the original single-task seed: gains relative to the lower-scoring reference do not establish a consistent advantage against the higher-scoring one."
      },
      {
        "type": "flow",
        "title": "Fixed-choice text understanding",
        "caption": "Conceptual task interface rather than open-ended generation.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Khmer text",
            "detail": "Provide the input and a fixed set of answer choices."
          },
          {
            "label": "Encode and score",
            "detail": "Use the multilingual representation to score options."
          },
          {
            "label": "Choose an answer",
            "detail": "Evaluate accuracy and confidence."
          },
          {
            "label": "Compare tasks",
            "detail": "Check specialists and shared models on the same data."
          }
        ],
        "figureNumber": "FIG. N26.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "transfer",
        "text": "2. Trained-task accuracy does not establish unseen-task understanding"
      },
      {
        "type": "paragraph",
        "text": "A held-out intent-option probe improves by 25.94 and 23.12 percentage points for its two adapted seeds relative to the frozen base, with reported paired intervals above zero. However, it uses a selected set of 12 option strings drawn from a previously used training partition; foundation-model exposure is unknown. The result supports only that fixed selection, not broad unseen-intent understanding."
      },
      {
        "type": "paragraph",
        "text": "A separate unseen natural-language-inference probe uses 65 Khmer rows from 37 premise clusters. The observed improvements of 3.08 and 6.15 percentage points have intervals crossing zero. The two same-recipe multitask seeds agree on only 26 of 65 predictions, and both show strong label-prior behavior. This does not establish stable inference ability or equivalence to the original model."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "ocr",
        "text": "3. A text decision system also depends on its input quality"
      },
      {
        "type": "paragraph",
        "text": "A document-image study compares 4,778 filtered text lines across 148 pages and 17 decree groups with matched synthetic renders. Codepoint character error is 10.69% for decree-derived line images versus 2.07% for synthetic images; the reported paired gap is 8.62 percentage points, with a 95% interval of 7.73 to 9.51. The grapheme-level gap is 12.11 points. These images are PDF re-renders of Word-exported decrees, not camera captures or scans. They establish a rendering-domain difference, not real-scan robustness or real-image intent accuracy."
      },
      {
        "type": "chart",
        "title": "OCR quality gap before text understanding",
        "caption": "Reported document-image comparison; lower codepoint CER is better. PDF-derived lines are not scans.",
        "panels": [
          {
            "title": "Codepoint CER",
            "unit": "percent",
            "max": 15,
            "precision": 2,
            "rows": [
              {
                "label": "PDF-derived decree lines",
                "value": 10.69,
                "highlight": true
              },
              {
                "label": "Matched synthetic renders",
                "value": 2.07
              }
            ]
          }
        ],
        "figureNumber": "FIG. N26.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "efficiency",
        "text": "4. Measure the actual decision system and keep the unresolved questions visible"
      },
      {
        "type": "paragraph",
        "text": "The budget-matched SIB-200 specialist study trains both seeds for about 1,056 updates, close to the multitask budget. It memorizes its 681 training rows but does not close the observed test gap; intervals remain too wide to establish a two-point noninferiority claim on the 204-row test. The isolated warm runtime evaluation covers eight checkpoints and four batch sizes, 32 configurations without memory exhaustion. The reported median is around 17.3 milliseconds per row, and the 95th percentile about 19.9 milliseconds on one RTX 3050 Laptop GPU."
      },
      {
        "type": "paragraph",
        "text": "These results illustrate the next priority: independently sourced, rights-cleared naturalistic Khmer intent data with reliable labels and sufficient statistical power. The measured trained-task and runtime results are useful, but reliable new-task transfer and authentic captured-document decision quality remain unresolved."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Khmer Decision Lab public research state and study summaries, reviewed 1 December 2026.",
        "url": "https://github.com/0x1d1e/khmer-decision-lab"
      },
      {
        "id": "2",
        "text": "Research state: exact seed comparisons, OCR results, transfer limits and runtime protocol.",
        "url": "https://github.com/0x1d1e/khmer-decision-lab/blob/main/research/RESEARCH-STATE.md"
      }
    ]
  },
  {
    "slug": "developer-studio-make-ocr-research-accessible",
    "index": "N-27",
    "title": "From command-line research to a visual OCR development studio",
    "category": "Applied ML / Document Workflows",
    "statusNote": "Engineering draft · Dec 2026",
    "summary": "A proposed integrated developer workspace makes OCR data generation, command configuration and independent evaluation more approachable while preserving explicit access and execution boundaries.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry",
      "khmerocr-portal"
    ],
    "keyTakeaways": [
      "A machine-readable command catalog can describe real nested CLI options instead of duplicating them by hand in a web interface.",
      "Separate access grants, private data snapshots, evaluation scoring and generation-job state from ordinary recognition workflows.",
      "The integration draft reports extensive automated tests but generation execution, full graph integration and live browser/API checks remain incomplete."
    ],
    "terms": [
      {
        "term": "CLI",
        "definition": "Command-line interface for executing a program and its operations."
      },
      {
        "term": "Command catalog",
        "definition": "Structured metadata describing available operations, flags and argument rules."
      },
      {
        "term": "Snapshot",
        "definition": "A pinned representation of a dataset or configuration used in a run."
      },
      {
        "term": "Worker",
        "definition": "A separate process that handles a submitted computation."
      },
      {
        "term": "Cutover",
        "definition": "Transitioning an existing service to a replacement implementation."
      }
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Building an OCR model involves much more than uploading a document. Researchers need to create datasets, inspect rendering conditions, choose training or inference options, evaluate predictions and reproduce the same configuration later. These capabilities are often exposed as command-line tools with many nested options. A visual development studio aims to make that work accessible without forcing users to memorize command syntax. The current FinTech OCR platform integration is a draft combining parts of this workflow, not a released or deployed developer product."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "catalog",
        "text": "1. Discover operations from the real program"
      },
      {
        "type": "paragraph",
        "text": "A visual interface that manually duplicates a command-line parser can become outdated as commands change. The proposed integration exposes the installed parser as a versioned JSON catalog, including nested command paths, aliases, option groups, defaults, types, choices and mutually exclusive arguments. Unavailable optional components receive explicit parser-status information instead of disappearing silently."
      },
      {
        "type": "paragraph",
        "text": "The earlier catalog change reports 76 parser nodes and 1,091 actions through depth three on its pinned base. Those counts describe discovered metadata, not 1,091 independently functioning user features. Resolved runtime configuration, execution permissions, resource schemas and artifact handling need additional contracts. The browser should build controls from the documented metadata while the server validates the actual requested operation."
      },
      {
        "type": "flow",
        "title": "From operation metadata to a usable research form",
        "caption": "Conceptual developer-studio contract; not a screenshot of a deployed product.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Discover installed commands",
            "detail": "Read versioned metadata and availability."
          },
          {
            "label": "Configure operation",
            "detail": "Expose documented fields and a preview."
          },
          {
            "label": "Validate request",
            "detail": "Check arguments, permissions and resource limits."
          },
          {
            "label": "Submit and inspect",
            "detail": "Track an admitted operation and its recorded outcome."
          }
        ],
        "figureNumber": "FIG. N27.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "boundaries",
        "text": "2. Separate data, model execution and scoring"
      },
      {
        "type": "paragraph",
        "text": "The integration includes Foundry generation presets, document synthesis, image ingestion, dataset append and overwrite handling, and owner-scoped evaluation runs. A bounded scoring worker evaluates prediction/reference pairs independently of recognition-model execution. The design also includes private dataset snapshots, managed storage bases and pinned font and dataset locations. Together these boundaries allow an evaluation to identify the data and configuration it actually used."
      },
      {
        "type": "flow",
        "title": "Three distinct research responsibilities",
        "caption": "Conceptual system boundaries. Submission and cancellation do not imply a working generator execution backend.",
        "layout": "branch",
        "steps": [
          {
            "label": "Developer workspace",
            "detail": "Configure permitted research operations."
          },
          {
            "label": "Data preparation",
            "detail": "Presets, source ingestion and generation requests."
          },
          {
            "label": "Inference configuration",
            "detail": "Preview supported model-processing settings."
          },
          {
            "label": "Independent evaluation",
            "detail": "Score submitted references and predictions in a separate worker."
          }
        ],
        "figureNumber": "FIG. N27.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "access",
        "text": "3. Make research operations appropriately accessible"
      },
      {
        "type": "paragraph",
        "text": "Ordinary document-recognition access is not equivalent to permission to manage datasets or launch development jobs. The draft introduces explicit Developer Studio grants and owner-scoped evaluation records. The user interface can display available capabilities, while the server remains responsible for admission and authorization. Separate identity and grant checks must not combine incompatible states during a concurrent account change. Private datasets and user-owned results also require isolation."
      },
      {
        "type": "paragraph",
        "text": "The Data Studio request contract distinguishes a small test generation from a dataset generation. It supports submission, status and cancellation, but the draft explicitly does not execute generation jobs or register generated output. A successful request response cannot be represented as a successful generated dataset."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "verification",
        "text": "4. What has been checked, and what still prevents release"
      },
      {
        "type": "paragraph",
        "text": "The combined backend draft reports 6,134 passing and 72 skipped automated tests on an editable checkout with a migrated scratch PostgreSQL database. Catalog checks, lint and formatting passed at the reported revision. One static type diagnostic remained. A scratch database migration reached one head, but the full integration review was blocked on missing upstream bindings and an unrun graph join."
      },
      {
        "type": "table",
        "caption": "Reported backend draft verification, not production acceptance.",
        "headers": [
          "Check",
          "Observed status"
        ],
        "rows": [
          [
            "Automated tests",
            "6,134 passed; 72 skipped"
          ],
          [
            "Catalog / lint / formatting",
            "Passed at reported revision"
          ],
          [
            "Static type check",
            "One diagnostic"
          ],
          [
            "Full integration and live browser/API E2E",
            "Not completed"
          ],
          [
            "Generation execution / output registration",
            "Not implemented in draft"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "These are useful engineering checks but not evidence of a completed browser workflow, real-job cutover or production reliability. The paired portal changes and restored-data rehearsal need independent validation. Preserve the public standalone OCR Foundry package while integrating the private development workflow. The practical goal is a discoverable, traceable and accessible research environment; the current draft is not ready to merge or deploy."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "FinTech OCR integrated Foundry and Developer Studio draft, reviewed 1 December 2026. Reported checks belong to the specified backend revision; no new tests or deployment were performed for this article."
      },
      {
        "id": "2",
        "text": "OCR Foundry public standalone toolkit.",
        "url": "https://github.com/0x1d1e/ocr-foundry"
      }
    ]
  }
];
