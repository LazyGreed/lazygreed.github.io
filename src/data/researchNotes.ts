import type { FieldNote } from '../types/portfolio';

// Curated internal research articles; external publication requires clearance.
export const researchNotes: FieldNote[] = [
  {
    "slug": "ggf-filler-separated-recall",
    "index": "N-10",
    "title": "Can geometric constraints make a small model remember better?",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "Geodesic Grassmann Flows tests whether keeping a model's memory representation orthonormal improves its ability to recall associations separated by irrelevant tokens.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Imagine asking a small model to remember that a particular key belongs to a particular value. After many irrelevant inputs, it must retrieve the correct value without rereading the original sequence. This is a simple but important version of the memory problem that language models face. Geodesic Grassmann Flows (GGF) is a research program exploring a structured way to update a recurrent state: preserve an orthonormal representation rather than letting its basis drift freely. The goal of this experiment is to isolate whether that constraint helps recall under a controlled synthetic condition."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "geometry",
        "text": "Why preserve a geometric constraint on memory?"
      },
      {
        "type": "paragraph",
        "text": "A matrix of basis vectors represents directions in a high-dimensional space. When those vectors are orthonormal, each has unit length and different vectors are perpendicular. That gives the representation a well-behaved coordinate system. Repeated unconstrained updates may distort the representation or cause directions to become redundant. A geometric memory update tries to preserve the orthonormality constraint while the represented subspace changes."
      },
      {
        "type": "paragraph",
        "text": "The experiment compares a structured update with an otherwise parameter-identical free update. This is important: giving one model more weights would obscure the contribution of the memory rule. At this stage, a positive result could arise from maintaining orthonormality rather than from the specific geometric path used to update it. The follow-up experiment asks that separate question."
      },
      {
        "type": "math",
        "formula": "UᵀU = I",
        "caption": "The columns of U are basis vectors, Uᵀ is the transpose, and I is the identity matrix. The equation means unit-length vectors with zero mutual inner products. It describes the geometric constraint, not the full recurrent update.",
        "expression": [
          "mrow",
          [
            "msup",
            [
              "mi",
              "U"
            ],
            [
              "mi",
              "T"
            ]
          ],
          [
            "mi",
            "U"
          ],
          [
            "mo",
            "="
          ],
          [
            "mi",
            "I"
          ]
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "instrument",
        "text": "A memory problem with deliberately irrelevant information"
      },
      {
        "type": "paragraph",
        "text": "The synthetic task writes sixteen key-value associations, interleaves irrelevant filler tokens and later queries the associated keys. The actual generator draws zero to six fillers independently after each binding and query, rather than inserting one fixed gap as the original protocol prose described. The report retains that discrepancy, so the evidence is scoped to the executed distribution."
      },
      {
        "type": "paragraph",
        "text": "Nine runs cover three seeds and three model conditions. Each run trains for 500 steps with 128 sequences per step, 16.38 million tokens. The two GGF variants each have 385,704 parameters; a separate DeltaNet recurrence reference has 382,608. The primary comparison requires at least five percentage points mean advantage for the constrained variant over its parameter-identical free-write counterpart, and at least 70% accuracy for its weakest seed."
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
        "text": "The constrained update improves recall in this condition"
      },
      {
        "type": "paragraph",
        "text": "The constrained model achieves approximately 98.4% mean recall and 98.0% at its weakest seed. The free-write version averages 80.2%, with its weakest seed at 58.1%. The exact paired difference recorded by the report is 0.1819, about 18.2 percentage points; the lowest constrained score is 0.9802. Both registered conditions pass."
      },
      {
        "type": "math",
        "formula": "Recall accuracy = correct retrieved values / graded queries",
        "caption": "Each query asks for a value associated with a key. Accuracy measures retrieval on the held-out synthetic condition, not open-ended language understanding.",
        "expression": [
          "mrow",
          [
            "mtext",
            "Recall accuracy"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mtext",
              "correct retrieved values"
            ],
            [
              "mtext",
              "graded queries"
            ]
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The improvement is uneven across seeds: two contribute much of the margin, and the third differs by about 3.3 points. Independent verification recorded support for the exploratory condition. That is useful evidence for further investigation, but it is not a demonstration that the same update will improve natural-language prediction, long-context reasoning or all recall distributions."
      },
      {
        "type": "table",
        "caption": "Held-out synthetic recall accuracy from the registered filler-gap replication.",
        "headers": [
          "Method",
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
        "text": "Change the memory pressure, not just the sequence length"
      },
      {
        "type": "paragraph",
        "text": "A related experiment considers a four-position causal attention window augmented by recurrent state. The primary question there is whether a Mamba-2 reference improves retrieval of bindings older than the window by at least five points; GGF is a descriptive comparator. That is a different experiment from the filler-separated test."
      },
      {
        "type": "paragraph",
        "text": "A more informative future comparison varies the number of bindings, repeated writes, key collisions and distance to the query independently. It keeps storage and training exposure comparable. A model that succeeds by exploiting a recent-token shortcut has not demonstrated persistent memory. Likewise, a model trained under one filler pattern must be tested on new patterns before claiming a broader mechanism."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "scope",
        "text": "What should be tested next?"
      },
      {
        "type": "paragraph",
        "text": "The result supports a narrow claim: a constrained recurrent write improved the measured filler-separated retrieval condition relative to a parameter-identical unrestricted write. We still need to establish why it helped. A free update followed by a projection back onto an orthonormal representation could potentially achieve the same effect without following the proposed geometric path."
      },
      {
        "type": "paragraph",
        "text": "The next article explains that mechanism-discrimination experiment and the larger research program's stopping decision. The point of the positive result is to direct further tests, not to transform a controlled synthetic benchmark into a claim of superior language intelligence."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Grassmannian memory research: filler-separated recall replication and its frozen protocol, November 2026. Reported internal results; the generator, comparison and thresholds are explained here."
      },
      {
        "id": "2",
        "text": "Related windowed synthetic-recall research protocol. Its primary Mamba-2 comparison is separate from the GGF replication."
      }
    ],
    "keyTakeaways": [
      "The constrained memory write reached 98.4% mean recall versus 80.2% for a parameter-identical unrestricted write.",
      "The three-seed replication met its registered thresholds on the actual filler-separated synthetic condition.",
      "The result does not yet identify a uniquely beneficial geometric update or establish a general language-model advantage."
    ],
    "terms": [
      {
        "term": "Associative recall",
        "definition": "Retrieve a value previously bound to a queried key."
      },
      {
        "term": "Recurrent state",
        "definition": "A fixed-size representation carried forward as new inputs arrive."
      },
      {
        "term": "Orthonormal basis",
        "definition": "Vectors of unit length that are mutually perpendicular, so their coordinates remain well-conditioned."
      },
      {
        "term": "Grassmannian",
        "definition": "The mathematical space of subspaces of a fixed dimension."
      }
    ]
  },
  {
    "slug": "ggf-retraction-and-stopping-gate",
    "index": "N-11",
    "title": "Why a simpler memory update challenges the original geometric hypothesis",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "The GGF follow-up distinguishes maintaining an orthonormal state from following a special geometric update, and explains why further scaling was stopped.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A positive experiment can establish that two designs behave differently without revealing which ingredient caused the difference. In the preceding memory study, a geometric update improved recall over an unrestricted one. But the geometric variant both changes the update trajectory and maintains an orthonormal representation. I want to know which of those properties matters. The follow-up adds a simpler comparison: make a free update, then restore orthonormality. That alternative tests the mechanism rather than merely repeating the original result."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "discrimination",
        "text": "Distinguish the special update from a simpler constraint"
      },
      {
        "type": "paragraph",
        "text": "The mechanism experiment compares a geometric reference with a free update followed by orthonormal retraction. The registered prediction requires a geometric advantage of at least five percentage points, with positive differences on all three seeds. Instead, the reference-minus-retracted difference is −0.01318, or −1.318 points; every seed has the opposite sign. The reported 90% paired interval is [−0.02327, −0.00309]."
      },
      {
        "type": "paragraph",
        "text": "The formal decision remains inconclusive because an additional condition demanded that the repaired model remain within five points of the original unrestricted model. Retraction exceeded that original model by about 20.37 points, so the clause could not pass. The protocol is not retroactively changed. The observed direction contradicts the geometric-specific prediction even though the frozen formal verdict cannot be rewritten."
      },
      {
        "type": "table",
        "caption": "Means in the mechanism-discrimination study; distinct from the original replication.",
        "headers": [
          "Method",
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
        "text": "What happens with a more direct follow-up comparison?"
      },
      {
        "type": "paragraph",
        "text": "A six-seed study tests a free write with Cholesky-based retraction at every step against the geometric write. Cholesky factorization is one numerical way to restore an orthonormal basis from its Gram matrix. The measured mean candidate-minus-reference difference is +0.0287, with interval [−0.0136, +0.0709]. Its lower endpoint exceeds the specified −0.02 noninferiority margin. The candidate therefore meets this particular registered comparison."
      },
      {
        "type": "paragraph",
        "text": "This does not establish that every approximate or cheaper retraction method is equivalent. A tangent-step contrast is descriptive and remains unresolved. Different schedules change both numerical behavior and cost, so they require their own measurements."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "gate",
        "text": "A promising component is not enough to fund a larger model"
      },
      {
        "type": "paragraph",
        "text": "The research program required five conditions before a larger pilot: a competitive retracted update, capacity at a larger association count, cheaper retraction, language-model parity and adequate compiled execution. Only the first condition was met. The capacity study completed four of ten planned runs. Retraction every fourth step reduced full-step time to 0.790 of the reference but lost 8.94 accuracy points, failing the desired quality-cost combination."
      },
      {
        "type": "paragraph",
        "text": "The two-seed language-prediction loss ratio is 0.98772 relative to the Transformer, with a 95% interval [0.96096, 1.01449]. However, the required auxiliary control became nonfinite, so the overall condition could not be graded as met. The compiled forward path had a time ratio of 0.2906 and matching logits, but the required gradient comparison was unavailable. The five-condition program gate consequently returned stop."
      },
      {
        "type": "math",
        "formula": "Passed scaling conditions = 1 / 5",
        "caption": "A program-level resource decision: conditions that were unmeasured or inconclusive are not the same as demonstrated failures.",
        "expression": [
          "mrow",
          [
            "mtext",
            "Passed scaling conditions"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mn",
              "1"
            ],
            [
              "mn",
              "5"
            ]
          ]
        ]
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
            "Retracted update − geodesic reference: +0.0287",
            "Met"
          ],
          [
            "Memory capacity at 24 associations",
            "Four of ten runs completed",
            "Not met"
          ],
          [
            "Cheaper retraction",
            "Cost unresolved; cheaper variant loses accuracy",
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
        "type": "chart",
        "title": "Five-condition scaling decision",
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
        "text": "Why forward speed is not training throughput"
      },
      {
        "type": "paragraph",
        "text": "The direction report projects a possible training envelope from observed throughput under a particular model shape. Extrapolating assumes that throughput stays constant as dimensions and training conditions change. That assumption is unverified. Memory traffic, numerical retraction, optimizer state and backward execution may all change the limiting resource."
      },
      {
        "type": "paragraph",
        "text": "A future implementation comparison should time complete matched training steps and check numerical and gradient agreement. The current forward-path observation is a useful engineering lead, not a measured maximum model size or training budget."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "conclusion",
        "text": "Keep the narrow finding; stop the unsupported scaling claim"
      },
      {
        "type": "paragraph",
        "text": "The evidence weakens a claim that the specific geometric trajectory is uniquely responsible for improved memory. A simpler retraction can match or surpass the reference in the measured recall comparisons. The broader language-model and efficiency claims remain unresolved, and the current scaling route did not clear its predefined gate."
      },
      {
        "type": "paragraph",
        "text": "Future research should isolate the contribution of state conditioning, test real recall capacity and compare complete execution paths. A decision not to spend more compute on the current design is compatible with continued investigation of the underlying geometric idea. That distinction is central to honest experimental engineering."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "GGF mechanism-discrimination and next-direction reports, November 2026. Formal grades, observed directions and program-level resource decisions are distinguished in the text."
      }
    ],
    "keyTakeaways": [
      "The retracted free-write model scored 99.63% versus 98.31% for the geometric reference in the mechanism test.",
      "The formal verdict remained inconclusive because the frozen decision rule had an unsuitable recovery condition; the predicted direction was contradicted.",
      "Only one of five conditions for further scaling was met. The program-level decision was to stop, not to claim every unmeasured mechanism failed."
    ],
    "terms": [
      {
        "term": "Retraction",
        "definition": "An operation that moves an updated representation back onto the required constraint surface, such as orthonormalizing its basis."
      },
      {
        "term": "Noninferiority",
        "definition": "A comparison asking whether a candidate is no worse than a reference by more than a predefined margin."
      },
      {
        "term": "Paired interval",
        "definition": "An uncertainty estimate computed from differences on matched seeds or trials."
      },
      {
        "term": "Advancement gate",
        "definition": "A set of predefined experimental conditions that must be satisfied before spending more resources."
      }
    ]
  },
  {
    "slug": "phoenix-byte-budgeted-behavior-transfer",
    "index": "N-12",
    "title": "PHOENIX: how much learned behavior can fit in a few bytes?",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "A controlled investigation into transferring knowledge between models, comparing compact teaching messages, packed examples and weight transformations under equal resource budgets.",
    "relatedProjectSlugs": [
      "eidavyr",
      "pmm"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Suppose two small neural networks start with different parameters. One has learned a rule or a fact; the other needs to acquire it without receiving an entire checkpoint. Could a tiny message transfer the useful behavior? PHOENIX investigates that question under strict byte budgets. Instead of judging a transfer method by its apparent sophistication, I compare what a receiver can actually reconstruct and generalize against what straightforward compression and exact algorithms can already achieve."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "protocol",
        "text": "Compare the entire acquisition-to-inference system"
      },
      {
        "type": "paragraph",
        "text": "A compact message may depend on information that is never included in its reported byte count. The teacher may see more examples, or the receiver may rely on a precomputed basis. To make a fair transfer comparison, match acquisition rights and charge serialized metadata, construction, receiver-side setup and reconstruction work."
      },
      {
        "type": "paragraph",
        "text": "The study separates two tasks. Arbitrary facts can be retrieved directly if their information is stored in the message. Rule composition requires applying learned transformations to unfamiliar combinations. The intended portability test uses a compatible receiver not used for transfer-design selection and removes the teacher, acquisition observations and transfer artifact from neural-only inference."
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
        "text": "A better code can explain a surprising improvement"
      },
      {
        "type": "paragraph",
        "text": "At a 128-byte budget in the packing study, rank coding reaches 32.51% depth-two accuracy, compared with 16.39% for packed replay. Rank coding represents a choice through its position in a known ordered set. The study attributes 99.77% of the observed gain to newly covered rows. At 512 bytes, the two approaches both score 27.05% at depth eight."
      },
      {
        "type": "paragraph",
        "text": "The portability study shows a similar pattern. At 128 bytes, directly covered rows account for 99.1% of rank coding's net depth-two improvement over factorized teaching in the held-out receiver. These are useful compression observations, not proof that the receiver acquired a new compositional learning mechanism. When testing transfer, always distinguish what the message directly contains from what the receiver infers beyond that information."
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
            "Initial study",
            "Composition ceiling at 128 B; fact gains follow direct coverage"
          ],
          [
            "Packing study, 128 B",
            "Depth-2 rank coding 32.51% vs packed replay 16.39%"
          ],
          [
            "Packing study, 512 B",
            "Both score 27.05% at depth 8"
          ],
          [
            "Receiver portability study",
            "Rank replay leads all three teaching methods on both outcomes across 12 comparisons"
          ]
        ]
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
        "text": "A model cannot reliably recover information its observations do not identify"
      },
      {
        "type": "paragraph",
        "text": "Consider a four-dimensional affine map. If the teacher sees enough appropriately placed input-output examples, the map can be determined exactly. In the spanning-observation regime, an exact solver matches the learned fit at full accuracy using identical frames and lower total CPU cost. When observations span only part of the space, multiple transformations remain consistent with them."
      },
      {
        "type": "paragraph",
        "text": "The right reference then depends on the information available. A posterior distribution represents plausible rules given the observations. A shared latent variable can also create dependencies among rules after observing data, so treating them as independently inferred can lose information. The learned joint-prediction pilot did not beat its conventional baseline. Its required absolute KL improvement was also unattainable because the reference loss was already below that margin and KL is nonnegative."
      },
      {
        "type": "math",
        "formula": "D_KL(P ∥ Q) = Σₓ P(x) log₂(P(x) / Q(x)) ≥ 0",
        "caption": "For discrete distributions, KL measures the discrepancy between reference P and prediction Q. A requested improvement larger than the baseline's nonnegative loss cannot be attained.",
        "expression": [
          "mrow",
          [
            "msub",
            [
              "mi",
              "D"
            ],
            [
              "mi",
              "KL"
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
              "P"
            ],
            [
              "mo",
              "∥"
            ],
            [
              "mi",
              "Q"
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
            "munder",
            [
              "mo",
              "∑"
            ],
            [
              "mi",
              "x"
            ]
          ],
          [
            "mi",
            "P"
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
            "mfrac",
            [
              "mrow",
              [
                "mi",
                "P"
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
              ]
            ],
            [
              "mrow",
              [
                "mi",
                "Q"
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
              ]
            ]
          ],
          [
            "mo",
            "≥"
          ],
          [
            "mn",
            "0"
          ]
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "geometry",
        "text": "Changing the receiver can change the best weight representation"
      },
      {
        "type": "paragraph",
        "text": "Later experiments compare compressed parameter updates, functional residuals and direct coefficient coding in controlled feature spaces. A receiver can represent the same behavior using different internal coordinates. Changing its basis may alter which coefficients are easy to quantize or reconstruct, even if the target function stays the same."
      },
      {
        "type": "paragraph",
        "text": "The tested hybrid allocator loses to the strongest capped control on mean composition loss at every compared cap in both regimes. Some same-prefix functional refinements are useful, but changing receiver geometry reverses parts of the ordering. The more credible next question is how an encoding interacts with receiver-local geometry, rather than whether one fixed allocation strategy is universally better."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "limits",
        "text": "What would count as a real transfer capability?"
      },
      {
        "type": "paragraph",
        "text": "The later exploratory comparisons use four paired worlds; portability uses three independent twin sets with one seed per architecture. Different depths, byte caps and repeated replays of the same worlds do not provide additional independent experiments. The archive contains executed exploratory studies and a separate December publication workstream; no published-paper or general capability claim follows from those records alone."
      },
      {
        "type": "paragraph",
        "text": "A stronger test requires fresh independent worlds, compatible receivers with distinct initializations, a matched acquisition budget, full accounting and independent interference and retention checks. A successful transfer method would improve unfamiliar compositions or preserve behavior at a demonstrably better cost than direct coverage and exact reconstruction. That is the research question PHOENIX still needs to answer."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "PHOENIX issue-level evidence synthesis and controlled transfer reports, reviewed 1 December 2026. Reported exploratory outcomes; unpublished source artifacts and the publication workstream are not required to read this article."
      }
    ],
    "keyTakeaways": [
      "At 128 bytes, rank coding scored 32.51% versus 16.39% for packed replay at depth two; almost all of the gain came from newly covered examples.",
      "Exact methods are particularly strong when the observed examples already identify the underlying rule.",
      "The tested hybrid allocator did not beat the strongest capped controls, and broader behavioral transfer remains unproven."
    ],
    "terms": [
      {
        "term": "Transfer artifact",
        "definition": "The serialized message or parameter change sent from a source model or teacher to a receiver."
      },
      {
        "term": "Packed replay",
        "definition": "A compact representation of observations that the receiver can replay or reconstruct."
      },
      {
        "term": "Composition depth",
        "definition": "How many transformations are combined in a test query."
      },
      {
        "term": "Affine map",
        "definition": "A linear transformation plus an offset, used here to construct controlled rule-learning worlds."
      },
      {
        "term": "KL divergence",
        "definition": "A measure of how one predicted probability distribution differs from a reference distribution; lower is better."
      }
    ]
  },
  {
    "slug": "continual-backbone-memory-and-trace-repair",
    "index": "N-13",
    "title": "Can a model reuse computations and compress its memories safely?",
    "category": "Machine Learning / Memory",
    "statusNote": "Exploratory research · Dec 2026",
    "summary": "Exploratory CPU experiments test repeated-computation shortcuts and compact memory representations, revealing why local efficiency gains can disappear when the complete workload is measured.",
    "relatedProjectSlugs": [
      "pmm",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Continually learning systems must retain useful information while processing new observations. One possible shortcut is to reuse computations that resemble earlier ones. Another is to store smaller representations of remembered facts. Both ideas sound efficient, but they have a hidden cost: a stale shortcut can produce an incorrect state, and compressed memories can lose information when their assumptions change. This research tests those mechanisms at small scale before spending resources on a larger neural model."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "first",
        "text": "Test small mechanisms before training a full model"
      },
      {
        "type": "paragraph",
        "text": "The first CPU studies compare four mechanisms on matched sequential streams. A compacted hierarchy attempts to store updates efficiently, but its immediate clean-overwrite result trails a flat control by 50 points. An information-filtering mechanism shows a short-term retention advantage that disappears at longer horizons. The trace shortcut and coded-memory mechanisms show conditional arithmetic and storage benefits and are selected for follow-up."
      },
      {
        "type": "paragraph",
        "text": "The initial trace probe reports an 86.52% mean recurring-operation reduction; syndrome storage reaches 2.95 times the exact-fact density of its matched-byte control under a correlated condition. These observations justify harder experiments, not a claim of successful continual learning. The initial hierarchy hypothesis is formally unsupported, while the other three initial exploratory verdicts are inconclusive."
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
        "type": "heading",
        "level": 2,
        "id": "trace",
        "text": "A fast shortcut can make the complete system slower"
      },
      {
        "type": "paragraph",
        "text": "A trace bypass attempts to reuse an approximate computation when a guard predicts that it is safe. If the guard misses a changed internal state, the resulting error can propagate through later recurrent updates. If it rejects too often, setup and fallback work consume the expected savings."
      },
      {
        "type": "paragraph",
        "text": "In the later two-way cache study, a middle-threshold guard falsely accepts 97 of 1,272 traces, 7.63%, against a limit of 1%. Its full-stream runtime is 192.9 milliseconds versus 39.1 for exact NumPy execution. The cache repeatedly recompiles when multiple signatures collide. A stricter guard avoids observed false accepts in its sweep, but a small workload cannot establish a reliable rare-failure bound."
      },
      {
        "type": "paragraph",
        "text": "The subsequent boundary-only repair takes 33.93 ms versus 34.81 ms for its same-run exact reference. It records zero false accepts among 774 bypasses, but only three of 24 return probes use the shortcut and the second colliding signature is not retained. Avoiding errors by declining to reuse useful work does not satisfy the full coverage requirement."
      },
      {
        "type": "table",
        "caption": "Reported full-stream time for exact and two-way middle trace variants.",
        "headers": [
          "Method",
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
            "Two-way guarded cache",
            "192.9 ms",
            "97 / 1,272"
          ]
        ]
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
                "label": "Two-way guarded cache",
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
        "text": "Compression depends on the reliability of reconstruction"
      },
      {
        "type": "paragraph",
        "text": "Syndrome coding stores a compact representation while using correlated side information to reconstruct a value. It is efficient when that side information is accurate. A guard can reject suspicious updates, but a strict guard can also discard legitimate new information. In the 36 KB follow-up, the guard-plus-escape design reaches 1.80 times the full-residual density on the clean stream but only 0.69 times under drift and poisoned inputs."
      },
      {
        "type": "math",
        "formula": "Density = correctly recovered facts / allocated bytes",
        "caption": "Count all allocated storage, including tables, model weights and unused reserved capacity. The result depends on the stated recovery tolerance and workload.",
        "expression": [
          "mrow",
          [
            "mtext",
            "Density"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mtext",
              "correctly recovered facts"
            ],
            [
              "mtext",
              "allocated bytes"
            ]
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The later repair improves density at 36 KB but misses the twofold target in every 256 KB condition. Under drift it reaches 1.39 times the matched control and 0.95 times the direct full-storage control. Many legitimate writes remain unresolved despite a low explicit rejection count. Count pending information that never reaches the store as well as rejected writes; a protective mechanism is not useful if it silently loses valid updates."
      },
      {
        "type": "chart",
        "title": "Guarded coded memory loses density under drift",
        "caption": "Reported Phase 1.5 guard-plus-escape ratios at 36 KB. Reference is the same-setting full-residual variant; both conditions miss the 2× density gate.",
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
        "text": "What the negative results teach us about efficient systems"
      },
      {
        "type": "paragraph",
        "text": "Both survivor pilots and their later repair attempts were formally unsupported after independent verification. The larger model-scale phase did not advance. The findings still provide concrete design requirements: include setup and full-stream time, vary collision pressure, measure shortcut coverage and conditional error together, and compare compressed memory against strong direct storage at multiple budgets."
      },
      {
        "type": "paragraph",
        "text": "This is how small exploratory studies save resources. They identify which assumptions fail while the experiments remain cheap. No general language-model capability or continual-learning performance is established by these mechanisms."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Continual backbone exploratory CPU studies, survivor pilot and selective repair reports, 25–26 November 2026. Results describe the specified synthetic workloads, not full language-model training."
      }
    ],
    "keyTakeaways": [
      "Initial small-scale studies identified conditional computation and storage benefits, not demonstrated model-level capabilities.",
      "A later trace-cache experiment took 192.9 ms versus 39.1 ms for exact execution, while its false-accept rate exceeded the 1% limit.",
      "The guarded memory design failed its density and protection gates; both follow-up repair pilots failed to advance."
    ],
    "terms": [
      {
        "term": "Trace cache",
        "definition": "A stored approximation or reusable path for a repeated computation."
      },
      {
        "term": "Guard",
        "definition": "A check that decides whether a shortcut may be used or exact computation is needed."
      },
      {
        "term": "Side information",
        "definition": "Related information available during reconstruction of a compressed value."
      },
      {
        "term": "Drift",
        "definition": "A change in the observation distribution that can invalidate prior assumptions."
      },
      {
        "term": "False accept",
        "definition": "A shortcut accepted by its guard even though its output exceeds the allowed error."
      }
    ]
  },
  {
    "slug": "prism-ta-routing-negative-result",
    "index": "N-14",
    "title": "When a document-routing shortcut fails: the Prism-TA experiment",
    "category": "Language Technology / Vision",
    "statusNote": "Negative research result · Dec 2026",
    "summary": "A proposed lightweight document router was tested against a simple geometry rule. The narrower routing experiment failed, while the broader document-parser design remains untested.",
    "relatedProjectSlugs": [
      "ftc-struct",
      "fintech-ocr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "A document-processing system might receive a single text line, a full page, or a table. Running the most expensive processing path on every input wastes compute; choosing the wrong cheaper path can lose important information. Prism-TA explores a broader document-understanding design, and one early experiment tests a small geometric rule for deciding how an input should be routed. It illustrates why an inexpensive heuristic needs a strong comparison and why a failed component should not be confused with a verdict on an entire untested architecture."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "hypothesis",
        "text": "Start with a problem a routing experiment can answer"
      },
      {
        "type": "paragraph",
        "text": "The broader Prism-TA proposal includes ideas for grammatical parsing, compact table structure, image unmixing, Khmer text constraints and uncertainty-aware routing. Those components are proposed, not measured. The narrower experiment asks whether a particular whitespace-based routing heuristic can outperform a conventional geometry rule."
      },
      {
        "type": "paragraph",
        "text": "An initial registered experiment was never launched. A pre-run check found that its two comparisons were effectively identical on the specified seed, making the acceptance rule unable to fail. Detecting that defect before training is more useful than calling an inevitable tie a positive result."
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
        "text": "The simple geometry rule wins this comparison"
      },
      {
        "type": "paragraph",
        "text": "The successor experiment ran once on a seeded synthetic stream. Its aspect-ratio reference scores 0.859266 macro F1 and the river rule 0.645314. On 767 cases where their decisions disagree, the aspect rule is correct 597 times and the river rule 170 times. The measured disagreement margin is negative, about −0.557. The registered routing hypothesis was not supported."
      },
      {
        "type": "math",
        "formula": "F1 = 2 × precision × recall / (precision + recall)",
        "caption": "Macro F1 averages the score separately across classes. This avoids treating performance on the most common class as the only measure of quality.",
        "expression": [
          "mrow",
          [
            "msub",
            [
              "mi",
              "F"
            ],
            [
              "mn",
              "1"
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
                "mn",
                "2"
              ],
              [
                "mo",
                "×"
              ],
              [
                "mtext",
                "precision"
              ],
              [
                "mo",
                "×"
              ],
              [
                "mtext",
                "recall"
              ]
            ],
            [
              "mrow",
              [
                "mtext",
                "precision"
              ],
              [
                "mo",
                "+"
              ],
              [
                "mtext",
                "recall"
              ]
            ]
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "The portfolio decision is to stop the tested routing pilot. It is not a rejection of the proposed grammar-based parser, table reconstruction or other components that did not run."
      },
      {
        "type": "chart",
        "figureNumber": "FIG. N14.2",
        "title": "The geometric baseline outperforms the proposed routing shortcut",
        "caption": "One seeded synthetic stream. Higher macro F1 is better. This does not establish routing performance on authentic Khmer documents.",
        "panels": [
          {
            "title": "Macro F1",
            "unit": "fraction",
            "max": 1,
            "precision": 4,
            "rows": [
              {
                "label": "Aspect-ratio reference",
                "value": 0.8592660165904105,
                "highlight": true
              },
              {
                "label": "River-count heuristic",
                "value": 0.6453143382810725
              }
            ]
          },
          {
            "title": "Correct decisions where rules disagree",
            "unit": "cases out of 767",
            "max": 767,
            "precision": 0,
            "rows": [
              {
                "label": "Aspect-ratio reference",
                "value": 597,
                "highlight": true
              },
              {
                "label": "River-count heuristic",
                "value": 170
              }
            ]
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "id": "instrument",
        "text": "Why the generated data matters"
      },
      {
        "type": "paragraph",
        "text": "The executed generator uses class-conditional image dimensions: synthetic lines frequently have a high width-to-height ratio, while pages are generated from a different size distribution and painted with bands. Those choices favor a simple aspect rule in many cases. The study does not contain actual Khmer–English pages, tables, handwriting or scanner captures."
      },
      {
        "type": "paragraph",
        "text": "For routing to be useful in a real application, the evaluation must include ambiguous images that require different processing. A complex page incorrectly sent through a line-only recognizer may lose content; a simple line sent through a full parser mostly wastes resources. Report downstream quality and cost rather than assuming every routing mistake has the same effect."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "controls",
        "text": "A stronger successor design must measure downstream outcomes"
      },
      {
        "type": "paragraph",
        "text": "A future study should hold recognition and page-structure components fixed, compare the best simple geometry rule with learned and uncertainty-based alternatives, and use source-disjoint cohorts. It should include multi-column pages, tables, figures, rotations and ambiguous cases. A policy that declines an uncertain cheap decision can be evaluated as a separate alternative."
      },
      {
        "type": "paragraph",
        "text": "Define the processing budget as actual branch execution cost and measure the quality loss caused by choosing the wrong branch. A router is useful only when its cheaper decisions preserve output quality at an acceptable risk. If a compact full parser is already fast enough, routing itself may be unnecessary."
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
        "figureNumber": "FIG. N14.3"
      },
      {
        "type": "heading",
        "level": 2,
        "id": "lesson",
        "text": "A failed heuristic is still useful research evidence"
      },
      {
        "type": "paragraph",
        "text": "FTC-Struct offers an analogous lesson. A geometric rule is a strong reading-order comparator, while learned geometric and visual representations are useful for the different task of semantic region detection. Neither observation implies that all document tasks should be handled by rules or by neural networks."
      },
      {
        "type": "paragraph",
        "text": "The research goal is to identify which mechanisms earn their cost under an explicit distribution. Prism-TA's tested shortcut did not do so on this synthetic stream; the complete proposal remains untested. A genuinely different and better-controlled evaluation would be needed before reviving it."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Prism-TA tri-axis routing verdict and follow-up synthetic-stream experiment, November 2026. The quoted F1 and disagreement counts are the recorded measurements; no real-document result or full-parser evaluation is claimed."
      }
    ],
    "keyTakeaways": [
      "A simple aspect-ratio rule achieved macro F1 of 0.8593 versus 0.6453 for the tested river-count routing rule on one synthetic stream.",
      "Among 767 disagreements, the aspect rule was correct 597 times and the river rule 170 times.",
      "The result rejects the measured routing hypothesis, not the full Prism-TA architecture or routing on genuine Khmer documents."
    ],
    "terms": [
      {
        "term": "Router",
        "definition": "A decision mechanism that selects which processing path to run."
      },
      {
        "term": "Aspect ratio",
        "definition": "Image width divided by height, a simple geometric feature."
      },
      {
        "term": "River count",
        "definition": "A proposed geometric feature based on whitespace patterns used in the tested routing rule."
      },
      {
        "term": "Macro F1",
        "definition": "The average of per-class F1 scores, giving each class equal weight."
      },
      {
        "term": "Pruned",
        "definition": "A decision to stop investing in a tested line of work, distinct from a verdict on untested ideas."
      }
    ]
  },
  {
    "slug": "khmer-ctc-orthotactic-decoding",
    "index": "N-15",
    "title": "Can the rules of Khmer spelling improve text recognition?",
    "category": "Language Technology / Vision",
    "statusNote": "Research decision · Dec 2026",
    "summary": "A character-decoding research program tests when additional linguistic constraints could recover OCR mistakes without making the system too slow. Its first development grid stopped; a more targeted successor remains unrun.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "An OCR model may predict a sequence of characters that does not form a valid Khmer cluster. A human reader can often recognize that something is wrong from the writing system itself. Could a decoder use those rules to recover the intended text? This research explores that possibility, but with a practical constraint: an expensive search that changes every prediction can consume the latency budget and introduce new mistakes. The next useful question is not whether a decoder can make a string look legal, but whether it can fix actual transcription errors at a measured cost."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "diagnosis",
        "text": "A legal string is not necessarily the right string"
      },
      {
        "type": "paragraph",
        "text": "The neural recognizer predicts probabilities for possible labels at each visual time step. Greedy CTC decoding takes the highest-probability path; a more expensive search considers alternative paths. Khmer constraints can reject some impossible character combinations, but they cannot recreate evidence removed by a clipped image or absent from the recognizer's probabilities."
      },
      {
        "type": "paragraph",
        "text": "Measure whether the correct transcript appears among the admissible candidates before spending time searching them. If the correct candidate is absent, a rule may produce a valid-looking but incorrect word. Legality, recoverability and transcription accuracy are different endpoints."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "previous",
        "text": "Why the first search stopped before held-out testing"
      },
      {
        "type": "paragraph",
        "text": "The previous development study evaluates eight candidate configurations. Its allowed decoder-only median latency is at most 1.25 times normalized greedy decoding. Both historical calibration runs exceed this limit at every point. The fastest candidate takes 1.761 times greedy decoding. The best error result still contains 88 degraded-Khmer edits against a permitted budget of three; the fastest and most accurate configurations need not be the same."
      },
      {
        "type": "paragraph",
        "text": "No configuration was eligible to freeze for held-out evaluation. Additional diagnostic work and fixture inspection did not replace the missing independent evaluation. The research decision stops the previous search grid, while its outcome-bearing experiment remains proposed with verdict pending. This is why the chart is labeled development screening rather than a final benchmark."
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
        "text": "Spend extra decoding effort only where it may help"
      },
      {
        "type": "paragraph",
        "text": "The successor design focuses on routing uncertain or illegal greedy predictions into a constrained decoding path. A high-confidence valid prediction can remain on the cheaper path. The comparison is against equally calibrated alternatives based on entropy, script margin, legality-only decisions and normalized greedy decoding. All use explicitly matched work budgets and comparison rules."
      },
      {
        "type": "paragraph",
        "text": "The proposed primary criterion requires at least a 0.05-percentage-point degraded Khmer grapheme-error improvement against normalized greedy and its matched alternatives, with separate clean-regression and latency conditions. Test clean text without the work cap so regressions cannot be hidden by skipping difficult cases. A mixed clean/degraded stream measures whether the router allocates effort sensibly when the true condition is unknown."
      },
      {
        "type": "math",
        "formula": "Decoder overhead = candidate median latency / normalized greedy median latency",
        "caption": "The old development grid required a ratio of at most 1.25. Faster decoding does not by itself establish better transcription.",
        "expression": [
          "mrow",
          [
            "mtext",
            "Decoder overhead"
          ],
          [
            "mo",
            "="
          ],
          [
            "mfrac",
            [
              "mtext",
              "candidate median latency"
            ],
            [
              "mtext",
              "normalized greedy median latency"
            ]
          ]
        ]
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
        "text": "Freeze the comparison and account for actual search work"
      },
      {
        "type": "paragraph",
        "text": "Validate the writing-system legality rules independently of the decoder. Calibrate alternatives on the same development data, with the same objectives and deterministic tie-breaking. Count actual label-extension operations under an explicit cap; compare zero-beam fallbacks separately from search-budget policies."
      },
      {
        "type": "paragraph",
        "text": "Before freezing the held-out test, verify that the candidate distribution has enough recoverable error for the requested gain to be possible. A good router should outperform strong simple selection rules rather than merely outperform always-on expensive decoding."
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
        "text": "The remaining question is measurable, but unanswered"
      },
      {
        "type": "paragraph",
        "text": "The previous research track was closed administratively and a successor protocol has been reviewed methodologically. That means the design has been inspected; it is not evidence that the proposed algorithm improves OCR. A frozen, independently admitted cohort and execution approval are still needed."
      },
      {
        "type": "paragraph",
        "text": "A useful result would preserve clean-text accuracy, recover genuine degraded-text mistakes and beat equally budgeted simple controls without violating the latency limit. That would be evidence for selective linguistic decoding. The current record motivates that experiment but does not establish the result."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Khmer CTC orthotactic decoding development calibration and stopping decision, November 2026. Held-out testing was not run."
      },
      {
        "id": "2",
        "text": "Successor legality-conditioned routing research protocol, reviewed 1 December 2026. Methodological review is separate from experimental execution."
      }
    ],
    "keyTakeaways": [
      "The previous eight-point development search missed both its decoder-latency and error targets.",
      "The fastest candidate took 1.761 times normalized greedy decoding; the best result left 88 degraded-Khmer edits against a budget of three.",
      "The successor proposes selective legality-conditioned search and matched uncertainty controls. It has not undergone held-out evaluation."
    ],
    "terms": [
      {
        "term": "CTC decoder",
        "definition": "Converts time-step label probabilities into a text sequence, collapsing repeated labels and blanks."
      },
      {
        "term": "Greedy decoding",
        "definition": "Choose the highest-probability label at each time step before CTC collapse."
      },
      {
        "term": "Beam search",
        "definition": "Retain multiple candidate sequences during decoding instead of just one."
      },
      {
        "term": "Orthotactic legality",
        "definition": "Whether the sequence of written characters follows the allowed ordering of a writing system."
      },
      {
        "term": "Headroom",
        "definition": "The maximum possible improvement available to a method under its given candidate set and information."
      }
    ]
  },
  {
    "slug": "native-v6-specialist-acquisition",
    "index": "N-16",
    "title": "Can one OCR model borrow another model's specialist ability?",
    "category": "Language Technology / Vision",
    "statusNote": "Proposed research · Dec 2026",
    "summary": "A weight-space research program investigates transferring degraded-text recognition into a compact base model while preserving clean-text behavior. The historical models failed the admission audit, so a fresh controlled acquisition is proposed.",
    "relatedProjectSlugs": [
      "fintech-ocr",
      "ocr-foundry",
      "eidavyr"
    ],
    "blocks": [
      {
        "type": "paragraph",
        "text": "Imagine two versions of a text recognition model. One is good at clean documents, while another has been adapted to blurred or degraded text. Instead of always running both models, could we transfer the specialist behavior into one compact model without damaging its existing accuracy? Neural Linker investigates that kind of preservation-constrained model adaptation. The challenge is establishing a fair comparison: a model that has seen more training data or inherited different weights may appear to improve for reasons unrelated to the proposed linking mechanism."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "admission",
        "text": "Matching model shapes does not establish a valid comparison"
      },
      {
        "type": "paragraph",
        "text": "The historical candidate pair uses FinTech OCR's native compact Conv-SE CTC v6 architecture. Its tensor shapes and text vocabulary are compatible. This is an important engineering prerequisite for combining parameters, but it does not establish scientific equivalence. The historical specialist record lacks the digest of its named parent, and the base was trained from a modified source tree whose exact changes are unavailable."
      },
      {
        "type": "paragraph",
        "text": "The audit also finds substantial shared image content between historical training datasets, with some reused images carrying different raw labels. The original study required training-pool isolation, so that pair is ineligible under its registered design. This is distinct from proving leakage into a new test cohort; the latter needs its own source-lineage audit. Compatible files cannot repair missing provenance."
      },
      {
        "type": "heading",
        "level": 2,
        "id": "new-design",
        "text": "Build the comparison from the same verified starting point"
      },
      {
        "type": "paragraph",
        "text": "The fresh acquisition starts with a native v6 base checkpoint that must meet absolute accuracy, exact-match, nonempty-output and prediction-diversity requirements on its admitted validation conditions. This avoids creating apparent improvement by comparing against a degenerate base. Train a degraded-image specialist and an equally optimized clean continuation from that verified base."
      },
      {
        "type": "paragraph",
        "text": "The clean continuation is a control for training longer: if both alternatives improve similarly, there is little evidence that targeted degradation acquisition is responsible. A separately proposed replay comparison contrasts 25% clean replay with none while preserving the original metric thresholds. The subsequent linking method would need to improve degraded recognition while keeping clean behavior inside the allowed regression limits."
      },
      {
        "type": "table",
        "caption": "Proposed fresh acquisition contrast; no outcome-bearing training yet.",
        "headers": [
          "Method",
          "Purpose"
        ],
        "rows": [
          [
            "Original compact v6 model",
            "Shared trained starting model"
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
            "Replay comparisons",
            "Compare using 25% clean replay data with none in a follow-up"
          ]
        ]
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
        "text": "Make independence something we can verify"
      },
      {
        "type": "paragraph",
        "text": "Unique filenames do not establish unique information. Trace source documents, text lines, original images, crops, exact image bytes and normalized transcripts. Related source content must remain within its allowed partition. An independent custodian retains the held-out identities and assets, while the training process receives only the authorized aggregate audit and immutable identifiers."
      },
      {
        "type": "paragraph",
        "text": "This protects both evaluation integrity and data rights. A genuine real-document cohort needs its own admission and usage clearance. Generating a new image from the same source line is not necessarily new independent evidence. The acquisition and evaluation protocols must define which kinds of overlap are permitted before training begins."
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
        "text": "Check reproducibility and the full cost of acquisition"
      },
      {
        "type": "paragraph",
        "text": "A strict deterministic CUDA CTC backward pass raised an error in the archived training environment. Two seeded single-update fixtures using CPU CTC with a CUDA model matched across all 122 recorded state entries. Strict checkpoint reload was exact; a fixed-batch, length-aware ONNX CPU fixture agreed with Torch logits within tolerance and with both valid-prefix greedy predictions."
      },
      {
        "type": "paragraph",
        "text": "These are engineering checks using invented inputs, not recognition performance results. Final training, export and the intended runtime path still need parity checks. Account for data preparation, scratch training, both fine-tunes, failed attempts, validation, export, CPU and GPU time and peak memory. A small final parameter update is not cheap if its unreported acquisition required substantial resources."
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
        "text": "What would demonstrate a useful specialist transfer?"
      },
      {
        "type": "paragraph",
        "text": "The acquisition study remains proposed with verdict pending. No outcome-bearing training or held-out study data were scored in the recorded preflight. Before running, freeze the corpus, environment, evaluation endpoints, thresholds and resource receipts; obtain the appropriate authorization and complete the independent split audit."
      },
      {
        "type": "paragraph",
        "text": "The next meaningful linking test would compare the transferred model with the base, the specialist and strong matched alternatives on clean and degraded images, measuring both accuracy and compute. Success requires acquiring the targeted ability without unacceptable regression. This is a case where stopping an invalid historical comparison is genuine progress: it makes a future result interpretable rather than merely impressive."
      }
    ],
    "footnotes": [
      {
        "id": "1",
        "text": "Native v6 specialist-acquisition readiness audit and fresh-acquisition engineering preflight, reviewed 1 December 2026. Historical source lineage did not meet admission requirements. The new experiment remains proposed; no linking result is claimed."
      }
    ],
    "keyTakeaways": [
      "The historical native v6 pair has compatible tensors and vocabulary, but its training lineage does not satisfy the original isolation requirement.",
      "A new experiment proposes a common base, a degraded specialist and an equally trained clean continuation to isolate the source of any improvement.",
      "Engineering fixtures demonstrate deterministic update, reload and export feasibility on invented inputs. No outcome-bearing specialist acquisition or linking experiment has run."
    ],
    "terms": [
      {
        "term": "Weight-space linking",
        "definition": "Transferring or combining behavior through model parameters rather than running separate specialist models."
      },
      {
        "term": "Specialist",
        "definition": "A model adapted to a narrower data condition, such as degraded images."
      },
      {
        "term": "Lineage",
        "definition": "The traceable ancestry of a checkpoint and its training data."
      },
      {
        "term": "Matched fine-tune control",
        "definition": "A model receiving comparable additional optimization under a different training condition."
      },
      {
        "term": "Parity check",
        "definition": "A comparison of the original model's outputs with its exported implementation."
      }
    ]
  }
];
