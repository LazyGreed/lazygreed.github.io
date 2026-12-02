import type { Project } from '../types/portfolio';

export const additionalProjects: Project[] = [
  {
    "slug": "ftc-struct",
    "index": "09",
    "title": "FTC-Struct",
    "category": "Document AI / Efficient Vision Models",
    "domains": [
      "ocr",
      "systems-engineering"
    ],
    "disciplines": [
      "language-perception",
      "systems-engineering"
    ],
    "statusLabel": "Research draft · not deployed",
    "tagline": "A smaller model for understanding the structure of a page.",
    "summary": "A geometry-first document-understanding program. A 610,000-parameter layout model outperformed an upstream reference on a frozen 500-page test sample and took 16.5 milliseconds per page in matched CPU timing. Table reconstruction and learned reading order did not pass their targets.",
    "technicalFocus": [
      "Page-region detection",
      "Geometry and visual evidence",
      "Table reconstruction",
      "Reading order"
    ],
    "highlights": [
      {
        "value": "0.61M",
        "label": "Layout model parameters",
        "detail": "Within a 1.2-million-parameter budget."
      },
      {
        "value": "+24.17 pp",
        "label": "Held-out layout mAP difference",
        "detail": "0.5316 versus 0.2899 on the frozen DocLayNet test sample."
      },
      {
        "value": "~25.5×",
        "label": "Matched layout speed ratio",
        "detail": "16.5 versus 422.4 ms/page with three CPU threads; not complete OCR."
      }
    ],
    "diagramType": "ftc-struct",
    "caseStudy": {
      "editorialIntro": "A scan contains more than characters. The positions of headings, paragraphs, images and table cells carry meaning. FTC-Struct asks whether small models and geometric rules can recover these relationships without the cost of a large document parser.",
      "problemQuestion": "Some structure is already visible in page geometry; other decisions require learned visual evidence. A compact system must discover which tasks need learning, rather than assuming every stage requires another neural network.",
      "motivationHypothesis": "Independent parameter and accuracy targets for layout, tables and reading order make the research falsifiable. A successful layout model cannot conceal a failed table model or an unnecessary learned ordering component.",
      "architectureDesign": "The layout branch represents candidate regions and their geometric relationships, then adds visual features for classification. The table branch reconstructs row and column relationships. The order branch compares learned scores with deterministic spatial partitioning.",
      "implementationDetails": "The layout model contains 0.61 million parameters and trained on 69,375 pages. A frozen 500-page sample drawn from untouched DocLayNet test data evaluated the selected configuration. ONNX export matched detections on 500 pages; package loading was demonstrated, not service deployment.",
      "experimentalMethodology": "Mean average precision (mAP) summarizes region-detection precision and recall under the evaluation's class and localization rules; higher is better. Table TEDS-Struct measures structural tree similarity. Match test pages, report bootstrap intervals and time both models idle at identical thread counts.",
      "resultsObservations": "The layout result is 0.5316 mAP [0.4987–0.5620] versus 0.2899 [0.2729–0.3218] for upstream PP-DocLayout_plus-L. Matched three-thread layout latency is 16.5 versus 422.4 ms/page. Table structure scores 0.6736 versus 0.8194, missing the target. Best learned reading order scores 0.9544, behind XY-cut supplied with page direction at 1.0000.",
      "limitationsLessons": "The positive result concerns held-out pages from the same dataset family. The reference is an upstream 20-class export, not the deployed 11-class fine-tune. Region proposal recall, table columns and automatic direction estimation remain open. The rule's perfect ordering score depends on a supplied direction cue.",
      "currentStatus": "Research draft, not a production replacement. Next, evaluate real documents outside the training domain, improve proposals and table columns, and compare automatic direction handling under a fair deployment protocol.",
      "references": [
        {
          "label": "FTC-Struct: the document-layout experiments",
          "url": "/notes/ftc-struct-geometry-first-document-ocr",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "DocLayNet dataset",
          "url": "https://github.com/DS4SD/DocLayNet",
          "note": "Public source of document-layout data used for evaluation."
        },
        {
          "label": "Evidence basis",
          "note": "FTC-Struct reported experiments as of 1 December 2026; no private repository access is needed for the explanation."
        }
      ]
    },
    "featuredRank": 2
  },
  {
    "slug": "quintet",
    "index": "10",
    "title": "Quintet",
    "category": "AI Agents / Workflow Engineering",
    "domains": [
      "agent-systems",
      "developer-tooling"
    ],
    "disciplines": [
      "agents-tooling"
    ],
    "statusLabel": "Public project · workflow improvements under review",
    "tagline": "Make AI coding teams accountable for their work.",
    "summary": "A system that coordinates specialized AI coding agents, assigns clear ownership and independently verifies software changes. It builds on existing coding platforms instead of requiring a new language model.",
    "technicalFocus": [
      "Native coding agents",
      "Parallel ownership",
      "Independent checking",
      "Coordination efficiency"
    ],
    "highlights": [
      {
        "value": "4",
        "label": "Worker roles",
        "detail": "Research, implementation, independent review and acceptance."
      },
      {
        "value": "4",
        "label": "Coding environments",
        "detail": "Pi, Claude Code, Antigravity CLI and Codex."
      },
      {
        "value": "18/18",
        "label": "Offline acceptance per arm",
        "detail": "All three replayed workflow variants passed their scripted cases."
      }
    ],
    "diagramType": "quintet",
    "caseStudy": {
      "editorialIntro": "AI coding agents can investigate and modify software, but several agents working together can duplicate effort, conflict over files or report success without evidence. Quintet organizes them into a team with distinct responsibilities.",
      "problemQuestion": "Parallel work is only useful if the resulting changes remain compatible. Evidence from a test must correspond to the exact code being reviewed, and small tasks should not pay the coordination cost of a large project.",
      "motivationHypothesis": "The design uses native worker tools, explicit ownership and independent verification. Routine tasks follow a smaller path; dependent changes receive more structured planning and checks.",
      "architectureDesign": "The coordinator assigns research to Nora, implementation to Felix, independent review to Vera and acceptance checks to Iris. Parallel writers use isolated checkouts and exclusive ownership. Evidence is tied to the tested revision, followed by a combined integration check.",
      "implementationDetails": "The public installer provides V1 and V2 workflows across four coding environments. Adaptive V2 and the heterogeneous V3 runtime are proposed improvements under review, not the current default release. They reduce routine ceremony, schedule dependencies and reconcile stale evidence or interrupted sessions.",
      "experimentalMethodology": "Compare identical scripted scenarios and acceptance probes. Record coordinator turns, tool calls, execution time and actual provider usage independently. The reported offline comparison covers six scenarios and three repetitions per variant, 54 trials total.",
      "resultsObservations": "All arms passed 18/18 trials. Average coordinator-facing calls were 28.50, 25.50 and 11.00 for original V2, improved V2 and proposed V3. V3 reduced coordinator turns to 1.67 but had greater replay wall time and estimated cost. This is a measured workflow trade-off, not a live billing or quality advantage.",
      "limitationsLessons": "Scripted adapters do not reproduce every behavior of live AI models. Parallel execution, verification and recovery have their own costs. Actual provider usage and live task quality remain unmeasured in the matched comparison.",
      "currentStatus": "Public implementation and workflow documentation. The adaptive and heterogeneous runtime proposals remain separate from released behavior until reviewed and validated.",
      "references": [
        {
          "label": "Quintet source and installation",
          "url": "https://github.com/LazyGreed/quintet",
          "note": "Public implementation and workflow documentation."
        },
        {
          "label": "The cost of coordinating AI agents",
          "url": "/notes/measuring-agent-coordination-overhead",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "The experiments in AI-agent communication",
          "url": "/notes/investigating-bounded-communication-between-ai-agents",
          "note": "Read the complete explanation, methods and evidence."
        }
      ]
    },
    "repositoryUrl": "https://github.com/LazyGreed/quintet",
    "repositoryNote": "View source on GitHub",
    "featuredRank": 3
  },
  {
    "slug": "khmerocr-portal",
    "index": "11",
    "title": "KhmerOCR Portal",
    "category": "Applied ML / Document Workflows",
    "domains": [
      "ocr",
      "systems-engineering"
    ],
    "disciplines": [
      "language-perception",
      "systems-engineering"
    ],
    "statusLabel": "Implemented application · private source",
    "tagline": "From a scanned document to an editable result.",
    "summary": "A browser application that makes Khmer–English recognition accessible to users. It connects document upload, processing status, review, corrections and exports without requiring model-training knowledge or command-line tools.",
    "technicalFocus": [
      "Document review",
      "Asynchronous processing",
      "Human correction",
      "Structured export"
    ],
    "highlights": [
      {
        "value": "Upload",
        "label": "Submit a document",
        "detail": "Follow processing through a stable job."
      },
      {
        "value": "Review",
        "label": "Correct the result",
        "detail": "Inspect recognized content and edit mistakes."
      },
      {
        "value": "Export",
        "label": "Preserve the work",
        "detail": "Produce a usable result with corrections."
      }
    ],
    "diagramType": "khmerocr-portal",
    "caseStudy": {
      "editorialIntro": "A recognition model becomes useful when people can submit documents, understand its output and fix mistakes. KhmerOCR Portal provides that browser-facing workflow for Khmer and English documents.",
      "problemQuestion": "A model's error rate cannot tell whether a user can finish a document. Processing may be interrupted, results may contain mistakes, and an export must preserve the user's corrections.",
      "motivationHypothesis": "Separate the recognition service from the browser. This allows model and service changes without tying every user interaction to inference implementation.",
      "architectureDesign": "The browser submits files and follows asynchronous job progress. The backend owns recognition, storage, authentication, quotas and persistence; the portal owns the user-facing review, correction and export experience.",
      "implementationDetails": "Vue and TypeScript support user and administration flows, runtime response validation and browser and proxy tests. The documented application includes uploads, progress, review, edits, exports, account preferences and diagnostics.",
      "experimentalMethodology": "Test complete user journeys, including interruptions, malformed responses, corrections and exports. Measure model quality, service reliability, accessibility and review effort separately.",
      "resultsObservations": "The implemented interface makes machine-generated text inspectable and correctable. It connects recognition research to a practical application. No adoption, uptime or production accuracy metric is reported.",
      "limitationsLessons": "Service integration and document structure remain separate verification problems. A research checkpoint should not be described as deployed merely because it loads. Access controls matter when documents contain sensitive information.",
      "currentStatus": "Maintained applied engineering; improvements should reduce the effort required to turn a submitted document into reviewed output.",
      "references": [
        {
          "label": "Turning recognition into a useful document workflow",
          "url": "/notes/ocr-from-model-to-review",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "FinTech OCR case study",
          "url": "/work/fintech-ocr",
          "note": "Inspect the recognition and document-structure toolkit."
        },
        {
          "label": "Evidence basis",
          "note": "Application workflow and interface documentation, reviewed 1 December 2026."
        }
      ]
    }
  },
  {
    "slug": "ai-portal",
    "index": "12",
    "title": "AI Portal",
    "category": "Applied AI / Platform Engineering",
    "domains": [
      "systems-engineering",
      "developer-tooling"
    ],
    "disciplines": [
      "systems-engineering",
      "agents-tooling"
    ],
    "statusLabel": "Implemented platform · private source",
    "tagline": "A usable front door for institutional AI services.",
    "summary": "An institutional web application and content platform that organizes access to AI services and resources. Its design focuses on maintainable integrations, content administration and understandable user interfaces.",
    "technicalFocus": [
      "Service discovery",
      "Content management",
      "Application integration",
      "Access boundaries"
    ],
    "highlights": [
      {
        "value": "Discover",
        "label": "Service entry point",
        "detail": "Make AI resources easier to find."
      },
      {
        "value": "Manage",
        "label": "Content and access",
        "detail": "Provide an administrative surface."
      },
      {
        "value": "Integrate",
        "label": "Application boundary",
        "detail": "Keep presentation separate from service implementation."
      }
    ],
    "diagramType": "ai-portal",
    "caseStudy": {
      "editorialIntro": "AI services often begin as isolated research tools or model endpoints. AI Portal provides a web application where institutional capabilities and resources can be organized and presented to users.",
      "problemQuestion": "Multiple independent services need consistent navigation, content management and access rules. A platform should accommodate changes in individual services without destabilizing the entire interface.",
      "motivationHypothesis": "Separate content presentation, administration, persistent application data and service integrations so each can evolve independently.",
      "architectureDesign": "The system uses a web application, an administrative surface and persistent storage. AI service integrations are explicit application interfaces rather than hidden dependencies inside each screen.",
      "implementationDetails": "The documented project uses Laravel, a frontend build workflow and PostgreSQL. It provides application and management surfaces; the portfolio does not expose private deployment configuration.",
      "experimentalMethodology": "Evaluate discovery, content persistence, access control and service-error handling through end-to-end checks. A working component does not establish complete user-workflow reliability.",
      "resultsObservations": "The implementation provides the application and management foundation for institutional AI resources. No public adoption, traffic or production throughput metric is available here.",
      "limitationsLessons": "Planned educational or service additions should not be described as completed without verification. Source access is restricted, so this case intentionally describes system boundaries rather than internal infrastructure.",
      "currentStatus": "Ongoing applied engineering focused on a maintainable, approachable service platform.",
      "references": [
        {
          "label": "Turning recognition into a useful document workflow",
          "url": "/notes/ocr-from-model-to-review",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "AI Portal application documentation, reviewed 1 December 2026."
        }
      ]
    }
  },
  {
    "slug": "eidavyr",
    "index": "13",
    "title": "Eidavyr",
    "category": "Machine Learning / Model Adaptation",
    "domains": [
      "predictive-memory"
    ],
    "disciplines": [
      "memory-learning"
    ],
    "statusLabel": "Early research · mechanism tests only",
    "tagline": "Can learned changes to a model compose like programs?",
    "summary": "A language-model research program investigating small parameter transformations that encode, combine and reverse changes in behavior. Mathematical correctness and strong conventional controls determine whether the approach merits further training.",
    "technicalFocus": [
      "Composable model changes",
      "Ordered transformations",
      "Reversibility",
      "Exact and statistical controls"
    ],
    "highlights": [
      {
        "value": "4,416/4,416",
        "label": "Synthetic development rows",
        "detail": "Both the learned and exact control reached the same ceiling."
      },
      {
        "value": "48 vs 2 B",
        "label": "Logical prefix storage",
        "detail": "Affine writer versus exact ledger in the synthetic task."
      },
      {
        "value": "3.308 vs 2.949",
        "label": "English bits per byte",
        "detail": "The fitted decoder trails the matched statistical predictor."
      }
    ],
    "diagramType": "eidavyr",
    "caseStudy": {
      "editorialIntro": "A model's parameters determine its behavior. Eidavyr explores whether small learned transformations can change that behavior in useful, composable and reversible ways, without relying on an ever-growing history of examples.",
      "problemQuestion": "A synthetic behavior can be perfectly reproduced by a simple exact algorithm. To justify learned parameter programs, the experiment must reveal a capability or efficiency advantage that such a control cannot already achieve.",
      "motivationHypothesis": "Separate operator correctness from useful learned behavior. First prove the transformations compose and reload correctly, then test whether a learned writer generalizes to unfamiliar combinations at a competitive cost.",
      "architectureDesign": "Affine operators combine a linear transformation and an offset; order matters when composing them. The proposed system would jointly learn shared operators and a causal writer that selects their composition.",
      "implementationDetails": "The initial NumPy prototype verifies composition, bias-aware compilation, bounded repair, reload and rollback. A development-only late-binding fit uses a fixed synthetic grammar; a separate 246,432-parameter English byte decoder measures basic text prediction.",
      "experimentalMethodology": "Give exact and learned comparators identical acquisition rights. Count serialized state and reconstruction cost, freeze evaluation and compare against a statistical language baseline using author-disjoint text.",
      "resultsObservations": "The learned affine fit and exact ledger both reach all 4,416 development rows, 288 reversal pairs and 1,024 late starts. The exact control uses two logical prefix bytes versus 48 for the writer. The fitted decoder scores 3.308 bits per byte, behind the matched n-gram at 2.949.",
      "limitationsLessons": "Perfect synthetic scores do not establish broad text intelligence. The comparator's ceiling blocks the full mechanism advancement, and the language instrument does not beat its baseline.",
      "currentStatus": "Early research, not a released general language model. Redesign a discriminating objective before scaling; broader language and coding evaluations remain future goals.",
      "references": [
        {
          "label": "Why simple baselines matter",
          "url": "/notes/controls-before-model-capacity",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "How small models remember",
          "url": "/notes/experiments-in-predictive-memory",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "Eidavyr validation and language-instrument evidence, reviewed 1 December 2026."
        }
      ]
    }
  },
  {
    "slug": "agyva",
    "index": "14",
    "title": "Agyva",
    "category": "Systems Engineering / Local AI Utilities",
    "domains": [
      "developer-tooling",
      "systems-engineering"
    ],
    "disciplines": [
      "agents-tooling",
      "systems-engineering"
    ],
    "statusLabel": "Public unofficial utility",
    "tagline": "Make local AI configuration visible and recoverable.",
    "summary": "An unofficial configuration and usage-management utility for Google's Antigravity command-line tool. It organizes local profiles and emphasizes protected credentials, recoverable changes and accurate usage visibility.",
    "technicalFocus": [
      "Local configuration",
      "Credential protection",
      "Recovery",
      "Usage visibility"
    ],
    "highlights": [
      {
        "value": "5",
        "label": "Dashboard views",
        "detail": "Accounts, usage, endpoints, routes and diagnostics."
      },
      {
        "value": "AES-256-GCM",
        "label": "Snapshot protection",
        "detail": "Authenticated encryption for local account snapshots."
      },
      {
        "value": "Linux",
        "label": "Locally tested platform",
        "detail": "macOS and Windows support is CI-configured, not locally hardware-verified."
      }
    ],
    "diagramType": "agyva",
    "caseStudy": {
      "editorialIntro": "Command-line AI tools can accumulate configurations, endpoints and authentication states. Agyva organizes local settings and available usage observations for Antigravity CLI. It is unofficial and not a Google service.",
      "problemQuestion": "Configuration changes need a recovery path. Credentials must remain protected, and cached usage observations should not be mistaken for live service limits.",
      "motivationHypothesis": "The utility uses explicit local profile state, credential protection and journaled recovery. The terminal interface and command line share core data.",
      "architectureDesign": "Encrypted local snapshots protect existing authentication state. A recovery journal records checkpoints, while configuration and usage information are represented separately.",
      "implementationDetails": "The public implementation includes five dashboard views, AES-256-GCM snapshots and configuration and endpoint-management functions. Cached quota readings are labeled according to their provenance.",
      "experimentalMethodology": "Verify recovery from interrupted updates, configuration isolation and platform credential storage. Separate locally tested behavior from CI-configured implementation.",
      "resultsObservations": "Linux is locally tested according to the public documentation. macOS Keychain and Windows Credential Manager support is implemented and CI-configured but not verified locally on hardware.",
      "limitationsLessons": "Google's FAQ states third-party tools and account rotation are unsupported on consumer plans. Agyva does not bypass limits or suspensions; use only where permitted by upstream policies and review the security model.",
      "currentStatus": "Public experimental utility; broader platform testing and accurate state representation remain important.",
      "references": [
        {
          "label": "Agyva source and security model",
          "url": "https://github.com/0x1d1e/agyva",
          "note": "Public implementation, security documentation and constraints."
        },
        {
          "label": "Antigravity FAQ",
          "url": "https://antigravity.google/docs/faq/",
          "note": "Vendor policy."
        }
      ]
    },
    "repositoryUrl": "https://github.com/0x1d1e/agyva",
    "repositoryNote": "View source on GitHub"
  },
  {
    "slug": "khmer-decision-lab",
    "index": "15",
    "title": "Khmer Decision Lab",
    "category": "Machine Learning / Khmer Text Understanding",
    "domains": [
      "predictive-memory"
    ],
    "disciplines": [
      "memory-learning",
      "language-perception"
    ],
    "statusLabel": "Public experimental research",
    "tagline": "Can a small Khmer model choose the right answer?",
    "summary": "A research suite for compact models that score a fixed set of candidate answers for Khmer text. It evaluates classification, confidence and transfer between decision tasks, rather than unrestricted generation.",
    "technicalFocus": [
      "Candidate-answer scoring",
      "Confidence calibration",
      "Task transfer",
      "Specialist controls"
    ],
    "highlights": [
      {
        "value": "R000–R017",
        "label": "Research series",
        "detail": "Protocols and results from baselines to transfer and efficiency."
      },
      {
        "value": "6 GB",
        "label": "Recorded GPU memory",
        "detail": "Experiments on an RTX 3050 Laptop GPU."
      },
      {
        "value": "Mixed",
        "label": "Transfer evidence",
        "detail": "The exploratory frozen-transfer primary hypothesis was not supported."
      }
    ],
    "diagramType": "khmer-decision-lab",
    "caseStudy": {
      "editorialIntro": "A small model does not always need to generate a paragraph. If an application must choose an intent, topic or answer from a known set, scoring those options may be a more focused task. Khmer Decision Lab investigates this idea for Khmer text.",
      "problemQuestion": "A model can succeed on familiar categories yet fail when choices change or a new task appears. The question is whether decision behavior transfers without sacrificing accuracy or confidence reliability.",
      "motivationHypothesis": "Compare shared models with specialized alternatives. Confidence calibration matters because a confidently wrong choice creates different risks from a clearly uncertain one.",
      "architectureDesign": "The model encodes input text and scores candidate responses. Experiments vary frozen representations, trained prediction heads, full fine-tuning and joint learning over multiple tasks.",
      "implementationDetails": "The public suite documents pretrained Laya Multilingual baselines, head-only and full fine-tuning, candidate order and count sensitivity, multitask transfer, synthetic OCR degradation and efficiency.",
      "experimentalMethodology": "Use pinned datasets and matched task-specialist controls. Evaluate accuracy, confidence calibration, candidate sensitivity and genuinely unseen transfer. A small test sample may not support a tight noninferiority conclusion.",
      "resultsObservations": "Baseline and fine-tuning studies are complete. The exploratory frozen-transfer primary hypothesis was not supported. A reported specialist comparison found no multitask loss on News, while SIB-200 noninferiority could not be established at the available sample size.",
      "limitationsLessons": "A fixed-choice scorer is not a general language generator. Results depend on task definition, candidate construction and test size; this is not a released public benchmark or production product.",
      "currentStatus": "Public research repository with protocols and results. Continue evaluating transfer, calibration and efficiency before a broader capability claim.",
      "references": [
        {
          "label": "Khmer Decision Lab research and results",
          "url": "https://github.com/0x1d1e/khmer-decision-lab",
          "note": "Public protocols and experimental findings."
        },
        {
          "label": "Why simple baselines matter",
          "url": "/notes/controls-before-model-capacity",
          "note": "Read the complete explanation, methods and evidence."
        }
      ]
    },
    "repositoryUrl": "https://github.com/0x1d1e/khmer-decision-lab",
    "repositoryNote": "View source on GitHub"
  }
];
