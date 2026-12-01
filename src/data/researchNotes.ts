import type { FieldNote } from '../types/portfolio';

// Curated internal research articles; external publication requires clearance.
export const researchNotes: FieldNote[] = [
  {
    "slug": "ggf-filler-separated-recall",
    "index": "N-10",
    "title": "Grassmannian memory: when a constrained write helps",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "A three-seed GGF replication tests orthonormal recurrent writes against a parameter-identical unconstrained control on filler-separated associative recall.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Associative recall asks a sequence model to bind a key to a value, preserve that association through intervening observations, and recover the value when the key appears again. A short-context model can appear competent when the last relevant write is still visible. Once the binding moves outside the attention window, the representation must retain information rather than merely locate a recent token. Geodesic Grassmann Flows (GGF) explores whether constraining a recurrent state to an orthonormal subspace improves that retention relative to an unrestricted delta-style write."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "geometry",
        "text": "1. A geometric hypothesis about recurrent memory"
      },
      {
        "type": "paragraph",
        "text": "A subspace representation carries information through its span. An orthonormal basis provides a well-conditioned coordinate representation of that span. The proposed geodesic-style update follows a structured path on the space of subspaces instead of allowing arbitrary drift in the basis. The scientific question is whether the constraint improves useful recall at a matched parameter and training budget, not whether the update can preserve orthogonality by construction."
      },
      {
        "type": "math",
        "formula": "UᵀU = I",
        "caption": "Orthonormal basis condition; this is the geometric invariant, not a complete definition of the implemented GGF recurrence."
      },
      {
        "type": "paragraph",
        "text": "A fair comparison must distinguish the geodesic direction from the numerical benefit of maintaining a well-conditioned basis. The initial filler-gap replication compares the constrained write with a parameter-identical unconstrained arm; subsequent mechanism studies introduce additional retraction controls. Do not infer from this first comparison that the geodesic itself is uniquely responsible for a gain."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "instrument",
        "text": "2. A controlled memory task"
      },
      {
        "type": "paragraph",
        "text": "The synthetic task separates binding and query events with intervening filler tokens. The locked protocol describes a fixed gap, but the actual frozen generator samples fillers after each binding and query. The report records the difference rather than rewriting the protocol after seeing outcomes. All arms share the executed generator, so the comparison remains interpretable under that actual condition; the claim must follow the generated distribution, not the original prose."
      },
      {
        "type": "paragraph",
        "text": "The replication uses three seeds and nine runs, each with 500 steps of 128 sequences. The two GGF arms have 385,704 parameters each; the DeltaNet comparator has 382,608. The registered acceptance compares the constrained write against the parameter-identical free write, requiring a paired mean improvement of at least 0.05 and a worst-seed constrained accuracy of at least 0.70."
      },
      {
        "type": "flow",
        "title": "Associative recall beyond intervening filler",
        "caption": "Illustrative event sequence; not the exact frozen generator tape. The generator interleaves fillers after bindings and queries.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Bind a key",
            "detail": "Write a key-value association."
          },
          {
            "label": "Interleave fillers",
            "detail": "Require persistent state across irrelevant events."
          },
          {
            "label": "Query the key",
            "detail": "Recover the latest relevant binding."
          },
          {
            "label": "Grade recall",
            "detail": "Compare matched seeded recurrence arms."
          }
        ],
        "figureNumber": "FIG. N10.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "results",
        "text": "3. The result is positive, but conditional"
      },
      {
        "type": "table",
        "caption": "Held-out synthetic recall accuracy from the registered filler-gap replication.",
        "headers": [
          "Arm",
          "Mean",
          "Minimum"
        ],
        "rows": [
          [
            "Constrained GGF",
            "0.984",
            "0.980"
          ],
          [
            "Unconstrained GGF",
            "0.802",
            "0.581"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The paired mean advantage is 0.182 in the report, comfortably above the 0.05 floor, and the minimum constrained score clears the competence requirement. Independent verification recorded supported for this exploratory condition on 27 November 2026. The earlier single-seed observation reproduces under the registered multi-seed instrument. This is not a validated confirmatory claim, and it does not establish an advantage on unrelated recall distributions or language modeling."
      },
      {
        "type": "chart",
        "title": "Filler-separated recall across three seeds",
        "caption": "Reported held-out synthetic results. The constrained write passes both registered thresholds on this condition; no general language-model claim.",
        "panels": [
          {
            "title": "Mean recall accuracy",
            "unit": "fraction",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained GGF",
                "value": 0.984,
                "highlight": true
              },
              {
                "label": "Unconstrained GGF",
                "value": 0.802
              }
            ]
          },
          {
            "title": "Worst seed",
            "unit": "fraction",
            "max": 1,
            "precision": 3,
            "rows": [
              {
                "label": "Constrained GGF",
                "value": 0.98,
                "highlight": true
              },
              {
                "label": "Unconstrained GGF",
                "value": 0.581
              }
            ],
            "reference": {
              "value": 0.7,
              "label": "Constrained-arm minimum gate"
            }
          }
        ],
        "figureNumber": "FIG. N10.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "controls",
        "text": "4. A different recurrence question needs a different test"
      },
      {
        "type": "paragraph",
        "text": "The related windowed synthetic recall study EXP-2026-0116 asks whether a Mamba-2 reference improves out-of-window retrieval over a four-position causal attention control by five percentage points. The local-attention and hybrid arms use similar but not identical parameter counts; their persistent recurrent storage is explicit. GGF is a descriptive comparator in that experiment, not the primary graded contrast. Its result must not be substituted for the filler-gap replication."
      },
      {
        "type": "paragraph",
        "text": "Recall accuracy can depend on the number of bindings, repetitions, collisions, filler placement, write/query ratio and how far queries occur beyond the receptive field. Increasing sequence length by appending irrelevant padding is not a robust capacity test. A future instrument should vary memory pressure independently of raw length, compare write rules under the same retraction, and report paired seed-level outcomes with uncertainty."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "scope",
        "text": "5. What the evidence does and does not establish"
      },
      {
        "type": "paragraph",
        "text": "The useful result is narrower than the architectural ambition: constraining the write improved the measured filler-separated retrieval condition relative to the particular unconstrained control. The next question is whether that benefit comes from a special geometric trajectory or from better conditioning of the stored representation. The follow-up note examines why a free write with retraction can remove the need for the original mechanism. That distinction determines whether further training effort should target geometry, state capacity or implementation efficiency."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Frozen replication report: https://github.com/0x1d1e/research/blob/main/docs/reports/ggf/gap-replication-results.md (restricted)."
      },
      {
        "id": "2",
        "text": "Registered protocol and independent verification: https://github.com/0x1d1e/research/blob/main/docs/reports/ggf/gap-replication-protocol.md."
      },
      {
        "id": "3",
        "text": "Related windowed recall protocol: https://github.com/0x1d1e/research/blob/main/docs/research/experiments/EXP-2026-0116.md. Internal draft; publication clearance required."
      }
    ]
  },
  {
    "slug": "ggf-retraction-and-stopping-gate",
    "index": "N-11",
    "title": "GGF after replication: geometry, retraction and the stopping gate",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "Why a free write followed by orthonormal retraction challenges the geodesic-specific mechanism, and why the five-condition scaling gate returned stop.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A positive result is the start of a mechanism investigation, not its end. The filler-gap GGF replication established a useful controlled observation, but it changed two things together: the write trajectory and the maintenance of an orthonormal state. A later study separated these ingredients. If an unconstrained write followed by retraction to an orthonormal basis works just as well, the initial evidence supports the broader constraint rather than a unique geodesic update."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "discrimination",
        "text": "1. Discriminate the write from the constraint"
      },
      {
        "type": "paragraph",
        "text": "Research PR #29 reports a preregistered comparison between a geodesic reference and a free write with orthonormal retraction. The registered direction predicted an advantage for the geodesic. The observed reference-minus-test mean was −0.01318; every paired seed was negative and the 90% paired interval was [−0.02327, −0.00309]. The retracted free arm actually scored higher. The formal outcome nevertheless remained inconclusive because a separate clause in the frozen decision rule required the repaired arm to stay near the original free arm, which it exceeded by too much. That is a defect in the decision rule, not support for the prediction."
      },
      {
        "type": "table",
        "caption": "Means in the mechanism-discrimination study; distinct from the original replication.",
        "headers": [
          "Arm",
          "Accuracy"
        ],
        "rows": [
          [
            "Free + orthonormal retraction",
            "0.9963"
          ],
          [
            "Geodesic + orthonormal placebo",
            "0.9836"
          ],
          [
            "Geodesic reference",
            "0.9831"
          ],
          [
            "Unconstrained free",
            "0.7926"
          ],
          [
            "Free + column normalization",
            "0.7507"
          ]
        ]
      },
      {
        "type": "chart",
        "title": "A retracted free write competes with the geodesic",
        "caption": "Mechanism-discrimination experiment; formal verdict inconclusive under the frozen rule despite the opposite observed direction.",
        "panels": [
          {
            "title": "Mean recall accuracy",
            "unit": "fraction",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "Free + orthonormal retraction",
                "value": 0.9963,
                "highlight": true
              },
              {
                "label": "Geodesic + orthonormal placebo",
                "value": 0.9836
              },
              {
                "label": "Geodesic reference",
                "value": 0.9831
              },
              {
                "label": "Unconstrained free",
                "value": 0.7926
              },
              {
                "label": "Free + column normalization",
                "value": 0.7507
              }
            ]
          }
        ],
        "figureNumber": "FIG. N11.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "followup",
        "text": "2. Narrow the follow-up to attainable contrasts"
      },
      {
        "type": "paragraph",
        "text": "The E2.3b follow-up uses six seeds at P=16. Its reported contrast compares free write with per-step Cholesky retraction against geodesic write. The observed mean difference C−A is +0.0287 with interval [−0.0136, +0.0709], clearing the specified noninferiority margin of −0.02. The tangent-step arm is a different contrast and remains descriptive; its interval includes differences worse than the margin. The result cannot be generalized from Cholesky retraction to every orthonormalization schedule."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "gate",
        "text": "3. Scaling needs more than one successful contrast"
      },
      {
        "type": "table",
        "caption": "The E5 gate binds each condition to a named study output; only the first condition passed.",
        "headers": [
          "Condition",
          "Recorded evidence",
          "Gate"
        ],
        "rows": [
          [
            "Noninferior retracted write",
            "E2.3b, C−A +0.0287",
            "Met"
          ],
          [
            "Capacity at P=24",
            "Four of ten runs completed",
            "Not met"
          ],
          [
            "Cheaper retraction",
            "E3.1 unresolved; E3.1b accuracy loss",
            "Not met"
          ],
          [
            "Language-model parity",
            "GGF/Transformer ratio 0.98772; auxiliary nonfinite",
            "Not met"
          ],
          [
            "Compiled efficiency",
            "Forward ratio 0.2906; gradient comparison unavailable",
            "Not met"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "E3.1b measured periodic-four versus Cholesky accuracy difference −0.0894, interval [−0.1580, −0.0209], with a whole-step cost ratio of 0.790. This does not establish the desired combination of accuracy and cheaper retraction. E4 found a faster compiled forward path, but gradient equivalence was not measured because CUDA graph capture failed. Forward speed is not a training-throughput claim. The frozen program-level E5 decision returned stop with one of five conditions met; missing measurements are not interchangeable with disconfirmed mechanisms."
      },
      {
        "type": "chart",
        "title": "E5 program-level stopping gate",
        "caption": "One of five registered scaling conditions met. Not-met conditions include unmeasured or inconclusive outcomes, not five independent falsifications.",
        "panels": [
          {
            "title": "Gate count",
            "unit": "conditions out of 5",
            "max": 5,
            "precision": 0,
            "rows": [
              {
                "label": "Met",
                "value": 1,
                "highlight": true
              },
              {
                "label": "Not met",
                "value": 4
              }
            ]
          }
        ],
        "figureNumber": "FIG. N11.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "cost",
        "text": "4. Why the proposed efficiency envelope is not a measured scale limit"
      },
      {
        "type": "paragraph",
        "text": "The direction report extrapolates a potential training envelope from observed throughput under a particular shape. That calculation assumes constant throughput when model dimensions and training regimes change. Kernel utilization, memory traffic, retraction cost, optimizer state and backward execution can all break that assumption. A compact forward implementation cannot establish the full-system budget until a matched training-step benchmark includes the actual gradient path and numerics."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "conclusion",
        "text": "5. Scientific outcome versus portfolio decision"
      },
      {
        "type": "paragraph",
        "text": "The follow-up evidence weakens a geodesic-specific interpretation and suggests that an orthonormal representation can be useful under the studied synthetic condition. It does not establish a superior language-model backbone or justify scaling the current implementation. The registry remains the authority for formal verdicts; the stage reports and program-level stop decision are separate from independent verification of individual records. The next research direction should isolate what state conditioning contributes, test genuine recall capacity and measure the full training path before revisiting the scale decision. An unrun condition remains unrun even when the portfolio chooses not to pursue it."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Mechanism discrimination: https://github.com/0x1d1e/research/pull/29."
      },
      {
        "id": "2",
        "text": "Follow-up synthesis: https://github.com/0x1d1e/research/blob/main/docs/reports/ggf/next-direction-report.md."
      },
      {
        "id": "3",
        "text": "Five-condition decision: https://github.com/0x1d1e/research/blob/main/docs/reports/ggf/e5-gate-decision.md. Restricted research; reported stage grades and portfolio decision are not blanket formal validation."
      }
    ]
  },
  {
    "slug": "phoenix-byte-budgeted-behavior-transfer",
    "index": "N-12",
    "title": "PHOENIX: transferring behavior under a strict byte budget",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "What happened when factorized teaching, packed replay and weight codecs competed under explicit acquisition, serialization and receiver-side budgets.",
    "relatedProjectSlugs": [
      "eidavyr",
      "pmm"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Transferring a learned capability between independently initialized models is different from copying a checkpoint. A transfer artifact might contain compressed examples, a teacher's behavioral targets, a parameter update, or a structured description of a rule. The interesting question is whether a compact artifact enables a receiver to generalize beyond the examples it directly covers, while preserving existing behavior. PHOENIX studies that question under explicit byte and computation budgets rather than comparing an inexpensive teaching payload with an uncharged receiver or oracle."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "protocol",
        "text": "1. Separate acquisition, transfer and reconstruction"
      },
      {
        "type": "paragraph",
        "text": "A sender's acquisition rights determine what it may know about the task. A receiver may have a different initialization or compatible held-out architecture. Charge the serialized frame, model-dependent setup, receiver covariates, decoding and reconstruction work. A transfer method that uses a small message but assumes access to large uncounted side information has not demonstrated compression of the complete system. Likewise, a method that memorizes fact values and a method that learns composition should be graded on separate endpoints."
      },
      {
        "type": "list",
        "items": [
          "Compare arbitrary fact retrieval independently from held-out rule compositions.",
          "Keep acquisition observations identical across competing arms.",
          "Test a receiver architecture withheld from transfer-design selection.",
          "Remove teacher, acquisition data, evaluator and transfer artifact from inference when measuring neural-only portability."
        ]
      },
      {
        "type": "flow",
        "title": "Charge the whole transfer pipeline",
        "caption": "Conceptual PHOENIX accounting boundary; a compact payload does not imply a cheap acquisition or reconstruction process.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Acquisition",
            "detail": "Match observations and sender rights."
          },
          {
            "label": "Serialize",
            "detail": "Charge packed examples, codes and metadata."
          },
          {
            "label": "Reconstruct",
            "detail": "Account for receiver setup and compute."
          },
          {
            "label": "Held-out inference",
            "detail": "Grade composition and fact retrieval separately."
          }
        ],
        "figureNumber": "FIG. N12.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "packing",
        "text": "2. Packed replay is an unexpectedly strong baseline"
      },
      {
        "type": "table",
        "caption": "Examples from the archived PHOENIX synthesis; distinct stages and caps.",
        "headers": [
          "Stage",
          "Reported observation"
        ],
        "rows": [
          [
            "PHX-00",
            "Composition ceiling at 128 B; fact gains follow direct coverage"
          ],
          [
            "PHX-01, 128 B",
            "Depth-2 rank coding 32.51% vs packed replay 16.39%"
          ],
          [
            "PHX-01, 512 B",
            "Both score 27.05% at depth 8"
          ],
          [
            "PHXPORT",
            "Rank replay leads all three teaching arms on both outcomes across 12 comparisons"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "In the 128-byte packing result, 99.77% of the gain falls on newly covered rows. At larger caps the relevant packed methods converge. The improvement is therefore largely a coverage and coding result rather than evidence that a receiver learned a more compositional mechanism. The portability pilot exhibits the same pattern: in the held-out receiver, rank-covered rows explain 99.1% of its net depth-two gain over factorized teaching at 128 bytes. This is why exact and packed controls are essential."
      },
      {
        "type": "chart",
        "title": "PHX-01 packing: direct coverage matters",
        "caption": "128-byte depth-2 comparison only. The archived analysis attributes 99.77% of the gain to newly covered rows, not a new learned compositional mechanism.",
        "panels": [
          {
            "title": "Depth-2 accuracy at 128 B",
            "unit": "accuracy (%)",
            "max": 100,
            "precision": 2,
            "rows": [
              {
                "label": "Rank coding",
                "value": 32.51,
                "highlight": true
              },
              {
                "label": "Packed replay",
                "value": 16.39
              }
            ]
          }
        ],
        "figureNumber": "FIG. N12.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "identifiability",
        "text": "3. When the acquisition data cannot identify a rule"
      },
      {
        "type": "paragraph",
        "text": "The partial-observation study considers affine maps whose observed inputs span all or only part of the state space. With a spanning acquisition mask, an exact solver identifies the map and matches the learned Walsh fit at full accuracy with identical frames and lower encode-through-inference CPU cost. With incomplete affine observations, multiple maps remain compatible with the acquisition data. A posterior over compatible maps provides a principled ceiling for inference; a learned method cannot be credited for information that its acquisition does not contain."
      },
      {
        "type": "paragraph",
        "text": "Shared-latent acquisition creates a different problem: the posterior over rule selectors may be dependent even when selectors are independent before observing data. Multiplying marginal distributions discards that dependence. PHX-02's learned joint pilot did not clear its screen; the required absolute improvement was also impossible given the conventional baseline's small nonnegative KL. The useful lesson is to test attainable margins before committing to a run."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "geometry",
        "text": "4. Weight transfer and representation geometry"
      },
      {
        "type": "paragraph",
        "text": "Later fixed-feature pilots compare a hybrid allocator, sparse tails, functional residuals and direct weight codecs. The tested hybrid loses to the strongest capped control on mean composition loss at all caps in both regimes. Some same-prefix refinement comparisons favor functional residuals, but changing the receiver basis reverses parts of the ordering. Matched weight codecs remain stronger than direct teaching targets in the tested receiver-basis conditions. Quantization geometry, alignment and receiver-local setup can dominate the result."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "limits",
        "text": "5. What is still unknown"
      },
      {
        "type": "paragraph",
        "text": "Four paired worlds support the R-stage comparisons, while portability uses three independent twin sets with one seed per architecture. Repeated depths, caps and same-input replays are not additional independent worlds. The archived synthesis records ten executed experiments with formal verdicts pending; the December publication branch contains further review and sign-off records not yet merged into main. No published paper or broad transfer capability follows from these exploratory pilots. Next work needs fresh-world replication, complete byte accounting, independently initialized receivers, interference and retention tests, and baselines with comparable acquisition rights. The broad question remains open even though the tested fixed allocator and teaching variants have been retired."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Evidence synthesis: https://github.com/0x1d1e/research/blob/main/studies/neural-architectures/phoenix/synthesis.md (restricted)."
      },
      {
        "id": "2",
        "text": "Byte-capped transfer pilots: https://github.com/0x1d1e/research/pull/31."
      },
      {
        "id": "3",
        "text": "December publication workstream: https://github.com/0x1d1e/research/pull/49 (unmerged when inspected on 1 December 2026). No public-release claim."
      }
    ]
  },
  {
    "slug": "continual-backbone-memory-and-trace-repair",
    "index": "N-13",
    "title": "Continual backbones: trace compilation, compaction and coded memory",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "A sequence of exploratory CPU studies examines recurrence shortcuts, interference, side-information storage and selective repair; local wins do not justify advancing the complete architectures.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A continually adapting model faces a resource allocation problem: information must survive updates without unbounded storage, and expensive computations should be reused only when reuse is safe. The continual-backbone program explored several mechanisms before attempting a large neural training run. Its small CPU instruments are intended to reject bad assumptions cheaply. Their formal verdicts and advancement decisions must be kept distinct because a promising local observation may justify a follow-up without satisfying the full scientific hypothesis."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "first",
        "text": "1. Four initial mechanism probes"
      },
      {
        "type": "table",
        "caption": "Initial exploratory portfolio decisions and their primary observations.",
        "headers": [
          "Mechanism",
          "Observation",
          "Disposition"
        ],
        "rows": [
          [
            "Compacted delta hierarchy",
            "Immediate overwrite −50 pp vs flat control",
            "Pruned"
          ],
          [
            "Trace-JIT backbone",
            "86.52% mean recurring FLOP cut; conditional",
            "Advanced to pilot"
          ],
          [
            "Information filter",
            "Retention advantage did not survive longer horizon",
            "Pruned"
          ],
          [
            "Syndrome memory",
            "2.95× mean exact fact density in initial correlated setting",
            "Advanced to pilot"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "These are small mechanisms on matched, seeded prequential streams, not end-to-end pretrained language models. Independent verification recorded EXP-2026-0101 not supported and EXP-2026-0102 through 0104 inconclusive. The last two rows illustrate why pilot disposition and scientific verdict are different: a local resource benefit can warrant a more demanding test without establishing the complete proposed system."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "trace",
        "text": "2. Trace compilation must charge guard failures and setup"
      },
      {
        "type": "paragraph",
        "text": "A trace bypass approximates a repeated computation and uses a guard to decide when it is safe to reuse. If the guard accepts a changed internal trajectory, the approximation can corrupt recurrent state; if it rejects frequently, the setup cost and fallback path erase the benefit. In the Phase 1.5 two-way cache study, the middle guard accepted 97 erroneous traces out of 1,272 accepts, or 7.63%, against a limit of 1%. All trace arms were slower than the exact NumPy interpreter over the complete workload."
      },
      {
        "type": "table",
        "caption": "Reported full-stream time for exact and two-way middle trace arms.",
        "headers": [
          "Arm",
          "Median time",
          "False accepts"
        ],
        "rows": [
          [
            "Exact interpreter",
            "39.1 ms",
            "No bypass"
          ],
          [
            "Two-way middle",
            "192.9 ms",
            "97 / 1,272"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "A later boundary-only repair reduced estimated arithmetic and reached a measured median of 33.93 ms versus 34.81 ms for the same-run exact reference. It recorded no false accepts among 774 accepted bypasses, but only three of 24 return probes used the bypass. The second colliding signature was not retained as required. Zero observed errors in a restricted workload cannot establish a rare-failure bound, and avoiding a risky prediction by never making it is not equivalent to retaining useful coverage."
      },
      {
        "type": "chart",
        "title": "Trace cache full-stream cost",
        "caption": "Phase 1.5 complete-workload timings include profiling and compilation. Separate Phase 1.6 matched timings are shown on their own scale.",
        "panels": [
          {
            "title": "Phase 1.5",
            "unit": "median ms",
            "max": 200,
            "precision": 1,
            "rows": [
              {
                "label": "Exact interpreter",
                "value": 39.1
              },
              {
                "label": "Two-way middle",
                "value": 192.9,
                "highlight": true
              }
            ]
          },
          {
            "title": "Phase 1.6 boundary-only repair",
            "unit": "median ms",
            "max": 40,
            "precision": 2,
            "rows": [
              {
                "label": "Same-run exact",
                "value": 34.81
              },
              {
                "label": "Repair",
                "value": 33.93,
                "highlight": true
              }
            ]
          }
        ],
        "figureNumber": "FIG. N13.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "coded-memory",
        "text": "3. Coded storage works only while side information is reliable"
      },
      {
        "type": "paragraph",
        "text": "Syndrome storage compresses an observed value by using correlated side information at reconstruction. The initial density gain motivated a learned-side-information pilot. At 36 KB the guard-plus-escape arm reached 1.80× the full residual density in the clean setting, but only 0.69× under drift with poison. It missed the 2× density gate in every condition and exceeded the false-cull limit. The guard protected some known anchors but discarded many legitimate near-anchor writes, showing that a guard can trade one kind of corruption for another."
      },
      {
        "type": "paragraph",
        "text": "The later selective repair improved density at 36 KB, but missed the 2× threshold in every 256 KB setting. In the drift setting it reached 1.39× the matched full-residual control yet only 0.95× the direct full control. Many legitimate attempts remained unresolved even when explicit rejections were low. A metric that counts only rejected writes misses an important form of loss: a pending update never promoted to memory."
      },
      {
        "type": "chart",
        "title": "Guarded coded memory loses density under drift",
        "caption": "Reported Phase 1.5 guard-plus-escape ratios at 36 KB. Reference is the same-setting full-residual arm; both conditions miss the 2× density gate.",
        "panels": [
          {
            "title": "Density relative to full residual",
            "unit": "multiple (×)",
            "max": 2,
            "precision": 2,
            "rows": [
              {
                "label": "Clean",
                "value": 1.8,
                "highlight": true
              },
              {
                "label": "Drift + poison",
                "value": 0.69,
                "highlight": true
              }
            ],
            "reference": {
              "value": 2,
              "label": "Advancement gate"
            }
          }
        ],
        "figureNumber": "FIG. N13.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "conclusion",
        "text": "4. Stop at the mechanism boundary"
      },
      {
        "type": "paragraph",
        "text": "Both Phase 1.5 survivor pilots and both Phase 1.6 repair pilots received not_supported formal verdicts after independent verification. The proposed model-scale gate did not advance. The evidence still helps design future instruments: charge setup and full-stream time, vary collision pressure, measure coverage as well as conditional error, count unresolved writes, and compare a compressed store with a competitive direct representation at multiple budgets. None of the studies establishes a continual language-model capability. The value lies in identifying exactly which small-scale assumptions failed before paying for a large run."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Continual backbone studies: https://github.com/0x1d1e/research/blob/main/docs/reports/backbone.md."
      },
      {
        "id": "2",
        "text": "Phase 1.5 survivor pilots: https://github.com/0x1d1e/research/blob/main/docs/reports/survivors/index.md."
      },
      {
        "id": "3",
        "text": "Phase 1.6 selective repair: https://github.com/0x1d1e/research/blob/main/docs/reports/sleep-repair/index.md. Restricted evidence; exploratory scope."
      }
    ]
  },
  {
    "slug": "prism-ta-routing-negative-result",
    "index": "N-14",
    "title": "Prism-TA: a routing heuristic is not a document architecture",
    "category": "Language Technology / Vision",
    "statusNote": "Negative research result · Dec 2026",
    "summary": "An exploratory geometric routing comparison failed, illustrating why a component-level rejection must not be confused with a verdict on the untested full parser.",
    "relatedProjectSlugs": [
      "ftc-struct",
      "fintech-ocr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Document parsers often dispatch inputs to different processing paths: a simple line recognizer, a page-layout module or a specialized table handler. A routing policy is attractive if it avoids running expensive components on uncomplicated inputs. The policy must nevertheless make decisions from features that are available at inference time and preserve the information required by the downstream tasks. Prism-TA investigated a lightweight geometric routing heuristic within a broader document-architecture proposal. The observed negative result applies to the heuristic, not to every proposed component."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "hypothesis",
        "text": "1. Establish what the experiment actually tests"
      },
      {
        "type": "paragraph",
        "text": "The full Prism-TA architecture includes proposed components beyond routing, such as a shift-reduce grammar, description-length-oriented table grids, an unmixing model, Khmer weighted finite-state decoding, a compact parser and an uncertain-band router. The research archive explicitly states that this full architecture is untested. EXP-2026-0109 stayed preregistered; its official entrypoint was not launched after the pre-run check identified a degenerate comparison. EXP-2026-0110 tested a narrower river-count routing rule on one seeded synthetic stream. Conflating the two would assign evidence to an experiment that never ran."
      },
      {
        "type": "flow",
        "title": "The tested routing component is not the entire parser",
        "caption": "Conceptual scope of the proposal. Only the narrow river-count routing heuristic was tested; the other branch represents unmeasured architecture.",
        "layout": "branch",
        "steps": [
          {
            "label": "Prism-TA proposal",
            "detail": "Separate a broad parser design from a component-level test."
          },
          {
            "label": "Routing heuristic",
            "detail": "Executed exploratory synthetic comparison; not supported."
          },
          {
            "label": "Remaining parser mechanisms",
            "detail": "Grammar, table grid, unmixing and other components untested."
          }
        ],
        "figureNumber": "FIG. N14.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "result",
        "text": "2. Interpret the registered negative"
      },
      {
        "type": "paragraph",
        "text": "The executed routing heuristic received a not_supported scientific verdict and the portfolio disposition pruned. That means the registered comparison did not support the hypothesis in its tested condition. The decision to stop investing in this pilot is an allocation choice; the broader proposal contains unmeasured components. The experiment provides no grounds for claiming that a full grammar-based parser, learned uncertainty estimator or table reconstruction algorithm must fail."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "instrument",
        "text": "3. Inspect the test distribution before interpreting the result"
      },
      {
        "type": "paragraph",
        "text": "A routing test should include situations in which the competing branches genuinely need different processing. A degenerate generator can make the simple baseline nearly sufficient by construction. A good benchmark should distinguish obvious single lines, multi-column pages, tables, headings, figure captions, diagrams, rotated content and cases whose appearance is ambiguous. Source-disjoint grouping matters because the same page template may appear in multiple rendered variations. The measured task's distribution, feature access and downstream cost should be reported beside classification accuracy."
      },
      {
        "type": "paragraph",
        "text": "In a practical pipeline the cost of a routing error is asymmetric. Sending a complex page through a simple line path can delete regions or destroy reading order, whereas routing a simple image through a more capable parser may mainly add compute. That asymmetry suggests reporting conditional downstream loss and latency, rather than maximizing a single routing score. An abstention path can also be valuable when a cheap classifier cannot distinguish the intended task."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "controls",
        "text": "4. A more discriminating successor experiment"
      },
      {
        "type": "list",
        "items": [
          "Compare against the strongest simple geometry-only rule, not merely a constant or random router.",
          "Measure branch quality and branch invocation cost separately, then evaluate their combined effect.",
          "Freeze real-document and synthetic cohorts independently, including hard cases around each decision boundary.",
          "Use matched downstream models and identical input images for competing routing policies.",
          "Record the distribution of failures instead of treating the majority-class accuracy as sufficient."
        ]
      },
      {
        "type": "paragraph",
        "text": "One important distinction is that routing quality and parser quality are not the same endpoint. A policy can correctly select the cheaper branch while both branches perform badly; an accurate parser can make a router redundant if its total cost is already small. A successor study should define the compute budget in terms of actual branch execution, the downstream quality tolerance and the penalty of incorrect routing before fitting a learned gate."
      },
      {
        "type": "flow",
        "title": "A successor routing instrument",
        "caption": "Conceptual proposal; not a measured experiment.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Admit document cohort",
            "detail": "Include ambiguous inputs and group source variants."
          },
          {
            "label": "Matched routing policies",
            "detail": "Compare geometry, abstention and learned selection."
          },
          {
            "label": "Fixed downstream branches",
            "detail": "Use identical recognizers and structure modules."
          },
          {
            "label": "Joint evaluation",
            "detail": "Measure quality loss and actual branch cost."
          }
        ],
        "figureNumber": "FIG. N14.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "lesson",
        "text": "5. Connection to geometry-first document OCR"
      },
      {
        "type": "paragraph",
        "text": "FTC-Struct reaches a similar lesson from another direction. A parameter-free rule is a meaningful baseline for reading order, but the learned geometry and visual layout arm is needed for a different semantic task. The right question is which component earns its computation under a defined data distribution. The failed Prism-TA routing pilot therefore narrows the empirical search without claiming to settle document architecture design. Keep the unexecuted protocol separate from the negative run, and require new evidence before reviving either the routing mechanism or the broader architecture."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Tri-axis topic verdict: https://github.com/0x1d1e/research/blob/main/docs/reports/tri-axis-verdict.md (restricted)."
      },
      {
        "id": "2",
        "text": "Canonical records EXP-2026-0109 and EXP-2026-0110 in the research archive. The full Prism-TA architecture is untested; no external release is asserted."
      }
    ]
  },
  {
    "slug": "khmer-ctc-orthotactic-decoding",
    "index": "N-15",
    "title": "Khmer CTC decoding: legality, latency and recoverable errors",
    "category": "Language Technology / Vision",
    "statusNote": "Research decision · Dec 2026",
    "summary": "Why the previous orthotactic decoding grid stopped, how legality-conditioned routing changes the instrument, and why the successor remains unrun.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A line recognizer produces a distribution over labels at each time step. Greedy CTC decoding takes the locally highest-probability labels and collapses repeats and blanks; more expensive decoders explore alternative alignments or incorporate linguistic priors. Khmer orthography motivates an additional constraint: some sequences of labels violate the allowed organization of base consonants, subscripts and vowel or mark positions. The question is whether recognizing those violations can improve actual transcription accuracy under a narrow CPU latency budget. A valid-looking output is not necessarily the right output."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "diagnosis",
        "text": "1. Separate legality from recoverability"
      },
      {
        "type": "paragraph",
        "text": "A recognizer error may originate in a clipped crop, an ambiguous raster, a missing glyph feature, or a decoder choice. An orthotactic constraint can reject an impossible sequence, but it cannot restore information that the posterior never assigns to the correct label. If the correct sequence is absent from the candidate set, adding beam search may only make a wrong answer more linguistically plausible. Measure candidate recoverability and greedy error independently; the difference places an upper bound on what a given search budget can rescue."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "previous",
        "text": "2. Why the previous grid did not advance"
      },
      {
        "type": "paragraph",
        "text": "The Phase 2 development calibrations in research PR #32 investigated the decoder under owner-approved development locks. Both historical calibration runs exceeded the registered 1.25× median decoder-only latency cap at all eight grid points. The fastest historical candidate took 1.761× normalized greedy latency. The best candidate still left 88 degraded Khmer edits on development against a budget of three. No configuration was eligible to freeze, and the report stops the current grid rather than selecting another threshold after seeing the outcome."
      },
      {
        "type": "table",
        "caption": "Development screening observations, not held-out results.",
        "headers": [
          "Endpoint",
          "Threshold",
          "Observation"
        ],
        "rows": [
          [
            "Decoder-only median latency",
            "≤1.25× greedy",
            "Fastest 1.761×"
          ],
          [
            "Degraded Khmer residual edits",
            "≤3",
            "Best 88"
          ],
          [
            "Held-out evaluation",
            "Frozen inputs and approval required",
            "Not run"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The formal experiment remains proposed with verdict pending; the development screening and the decision to discontinue the old search are separate. Fixture readiness and crop-to-document lineage remain open in the source. Supplementary inspections and derived-result replays do not constitute an independent held-out experiment."
      },
      {
        "type": "chart",
        "title": "Development screen: both limits missed",
        "caption": "Fastest latency and best residual-edit count need not come from the same grid point. Development screening only; held-out evaluation did not run.",
        "panels": [
          {
            "title": "Decoder-only median latency",
            "unit": "multiple of greedy",
            "max": 2,
            "precision": 3,
            "rows": [
              {
                "label": "Fastest candidate",
                "value": 1.761,
                "highlight": true
              }
            ],
            "reference": {
              "value": 1.25,
              "label": "Maximum allowed"
            }
          },
          {
            "title": "Degraded Khmer residual edits",
            "unit": "edit count",
            "max": 100,
            "precision": 0,
            "rows": [
              {
                "label": "Best candidate",
                "value": 88,
                "highlight": true
              }
            ],
            "reference": {
              "value": 3,
              "label": "Maximum allowed"
            }
          }
        ],
        "figureNumber": "FIG. N15.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "successor",
        "text": "3. The legality-conditioned successor"
      },
      {
        "type": "paragraph",
        "text": "Research PR #36 records administrative closure of the original EXP-2026-0113 issue under the pruned disposition. A successor proposes routing uncertain or illegal greedy outputs through a constrained decoder. This changes the hypothesis from running an expensive search everywhere to identifying where extra work can help. It explicitly compares normalized greedy, legality-triggered greedy, entropy-only and script-margin policies with equal calibration and work budgets. A compute-aware router must compete against these simple alternatives, not only against an always-on expensive decoder."
      },
      {
        "type": "paragraph",
        "text": "A difficulty is that an average work cap can hide failures on clean text. The new design therefore includes uncapped clean-slice evaluation and a separately specified mixed clean/degraded stream diagnostic. Its primary criterion uses a degraded Khmer grapheme-error improvement of at least 0.05 percentage points against normalized greedy and matched comparators, with separate clean regression and latency gates. The exact integer headroom rule distinguishes insufficient, sufficient and unresolved oracle headroom rather than letting rounding decide whether the experiment is worth running."
      },
      {
        "type": "flow",
        "title": "Legality-conditioned CTC routing",
        "caption": "Conceptual successor protocol. Compare all routing policies under matched calibration and work caps; no held-out result.",
        "layout": "sequence",
        "steps": [
          {
            "label": "CTC emissions",
            "detail": "Decode the normalized greedy candidate."
          },
          {
            "label": "Legality / uncertainty check",
            "detail": "Determine whether extra search is justified."
          },
          {
            "label": "Constrained work",
            "detail": "Invoke bounded decoding or the zero-beam fallback."
          },
          {
            "label": "Score actual text",
            "detail": "Measure degraded gain, clean regression and latency."
          }
        ],
        "figureNumber": "FIG. N15.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "protocol",
        "text": "4. Preserve the controls"
      },
      {
        "type": "list",
        "items": [
          "Validate orthotactic legality independently of the decoder under test.",
          "Calibrate competing routing policies with identical data, objectives, tie-breaks and arrival order.",
          "Count actual attempted label appends under the same active work cap.",
          "Evaluate zero-beam fallbacks separately from beam-budget comparisons.",
          "Measure clean, degraded and mixed workloads; keep normalization and timing boundaries fixed."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "status",
        "text": "5. What remains unresolved"
      },
      {
        "type": "paragraph",
        "text": "Methodological verification of the successor protocol is not an outcome-bearing run. The proposed successor needs a frozen admitted cohort, verified attainable headroom, and scoped execution approval before testing. An improvement on legality alone would not suffice if the decoded text is less faithful, nor would a gain on a degraded slice justify regressions on clean text. The strongest practical result would be a routing policy that preserves quality on easy cases, spends extra work only where recoverable mistakes exist, and beats equal-budget simple controls. That claim is not established yet."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Development calibration and stopping record: https://github.com/0x1d1e/research/pull/32."
      },
      {
        "id": "2",
        "text": "Administrative closure and successor protocol: https://github.com/0x1d1e/research/pull/36."
      },
      {
        "id": "3",
        "text": "Successor hypothesis: https://github.com/0x1d1e/research/blob/main/docs/research/hypotheses/khmer-legality-conditioned-routing.md. Restricted source; held-out evaluation pending."
      }
    ]
  },
  {
    "slug": "native-v6-specialist-acquisition",
    "index": "N-16",
    "title": "Neural Linker for OCR: why fresh specialist acquisition matters",
    "category": "Language Technology / Vision",
    "statusNote": "Proposed research · Dec 2026",
    "summary": "The native v6 specialist study remains blocked by historical lineage and resource-accounting gaps; a fresh acquisition design isolates the actual preservation-constrained editing question.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A specialist recognizer trained on degraded text may recover information that a clean-text base handles poorly. Weight-space linking asks whether some of that specialization can be transferred into the base while retaining its behavior on clean inputs. A direct merge, low-rank update or fitted correction can all appear effective if the base and specialist have compatible representations. The evaluation must separate the effect of the linking mechanism from ordinary fine-tuning, additional data exposure and shared ancestry. Otherwise a successful merge tells us little about preservation-constrained capability transfer."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "admission",
        "text": "1. Compatibility is necessary, not sufficient"
      },
      {
        "type": "paragraph",
        "text": "The readiness audit in research PR #37 identifies a native Conv-SE CTC v6 candidate pair with matching tensor-entry structure and identical vocabulary bytes. That satisfies useful engineering preconditions: shape compatibility and output-label identity. It does not establish a valid scientific comparison. The historical specialist's manifest names a scratch parent without the corresponding parent digest, and the recorded source tree for the base was dirty without a recoverable effective patch. Reproducing the architecture does not reproduce the exact acquisition history."
      },
      {
        "type": "paragraph",
        "text": "The audit also finds substantial shared indexed image payloads between the two training LMDBs, with differing raw labels on some reused rows. The reuse violates the original study's train/train isolation requirement. It is not automatically evidence of contamination of an as-yet unadmitted held-out cohort: evaluation leakage needs a separate source-lineage analysis. The distinction matters because correcting the wrong type of leakage can leave the original scientific confound intact."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "new-design",
        "text": "2. Acquire the arms together under one frozen plan"
      },
      {
        "type": "table",
        "caption": "Proposed fresh acquisition contrast; no outcome-bearing training yet.",
        "headers": [
          "Arm",
          "Purpose"
        ],
        "rows": [
          [
            "Native v6 base",
            "Common terminal starting checkpoint"
          ],
          [
            "Degraded specialist",
            "Measure targeted adaptation"
          ],
          [
            "Compute-matched clean fine-tune",
            "Control for additional optimization"
          ],
          [
            "Replay variants",
            "Compare 25% clean replay vs zero replay in follow-up"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The fresh acquisition study requires the base to pass absolute recognition, exact-match, nonempty-output and prediction-diversity gates in each required validation cell. This prevents a degenerate base from creating artificial improvement headroom. The degraded specialist and matched clean continuation isolate the targeted acquisition change from the effect of simply training longer. The replay-aware follow-up preserves the original thresholds while comparing a specified clean replay fraction with no replay."
      },
      {
        "type": "flow",
        "title": "Fresh native-v6 acquisition arms",
        "caption": "Proposed design, not outcome-bearing training. The two fine-tunes share a verified base and matched optimization exposure.",
        "layout": "branch",
        "steps": [
          {
            "label": "Native v6 terminal base",
            "detail": "Must pass absolute admission gates."
          },
          {
            "label": "Degraded specialist",
            "detail": "Acquire targeted degradation behavior."
          },
          {
            "label": "Clean continuation",
            "detail": "Control for additional optimization."
          }
        ],
        "figureNumber": "FIG. N16.1"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "lineage",
        "text": "3. Make isolation a verifiable data property"
      },
      {
        "type": "paragraph",
        "text": "Dataset identities should be tracked across source document, source line, original image, crop, image bytes and normalized text. Independently generated identifiers do not prove independence when the underlying source content is shared. The proposed validation checks cross-pool content hashes and document lineage, while an independent custodian retains held-out manifests. The acquisition arm receives only the permitted aggregate audit and immutable digests, not hidden evaluation rows. A rights-cleared corpus and verified split audit are preconditions for a legitimate run."
      },
      {
        "type": "flow",
        "title": "Independent admission and evaluation boundary",
        "caption": "Conceptual custody workflow; no corpus or held-out result has been admitted by this figure.",
        "layout": "sequence",
        "steps": [
          {
            "label": "Source lineage",
            "detail": "Audit documents, images, crops, labels and hashes."
          },
          {
            "label": "Independent custodian",
            "detail": "Keep held-out identities and contents sealed."
          },
          {
            "label": "Approved acquisition",
            "detail": "Receive only permitted aggregate audit and digests."
          },
          {
            "label": "Frozen comparison",
            "detail": "Require authorization and matched resource receipts."
          }
        ],
        "figureNumber": "FIG. N16.2"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "engineering",
        "text": "4. Preflight determinism and charge acquisition cost"
      },
      {
        "type": "paragraph",
        "text": "PR #47 reports engineering fixtures using invented tensors. Strict CUDA CTC backward raised a determinism error in the archived environment; seeded single-update FP32 fixtures using CPU CTC with the CUDA model matched across 122 state entries. Strict safetensors reload was exact, and a fixed-batch length-aware ONNX fixture matched Torch logits within tolerance and valid-prefix greedy output. These checks establish implementation feasibility on controlled inputs only. Final exports, the training adapter and full-study cost accounting still need verification."
      },
      {
        "type": "list",
        "items": [
          "Count examples and bytes seen, optimizer steps, preparation and failed attempts.",
          "Record CPU/GPU time, peak memory, covered FLOPs and explicit unmeasured operations.",
          "Pin code, fonts, normalization, vocabularies, seeds and source manifests.",
          "Keep the original metric thresholds unchanged and obtain fresh scoped approval."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "state",
        "text": "5. Do not claim a specialist-linking result before acquisition"
      },
      {
        "type": "paragraph",
        "text": "The canonical acquisition record remains proposed with verdict pending. Engineering checks and proposed experiments do not prove the linking method works on synthetic degradation or authentic documents. A fair linking test becomes possible only after the base and specialist are admitted, the held-out cohort is independently audited, and cost-equivalent controls are available. This is a case where the most valuable research outcome so far is avoiding an invalid experiment: fresh acquisition costs compute, but an apparently positive result from untraceable historical weights would cost more to interpret and reproduce."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Native v6 readiness and follow-up registration: https://github.com/0x1d1e/research/pull/37."
      },
      {
        "id": "2",
        "text": "Fresh acquisition preflight: https://github.com/0x1d1e/research/pull/47 (draft, inspected 1 December 2026)."
      },
      {
        "id": "3",
        "text": "Canonical records EXP-2026-0114, EXP-f80cc9f20c0d42738171453537bc7cc1 and EXP-510b010d1b2e4a2c9714f3463740a10c. Restricted research; no acquisition result claimed."
      }
    ]
  }
];
