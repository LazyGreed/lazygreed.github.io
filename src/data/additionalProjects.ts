import type { Project } from '../types/portfolio';

export const additionalProjects: Project[] = [
  {
    "slug": "ftc-struct",
    "index": "09",
    "title": "FTC-Struct",
    "category": "Machine Learning / Document Understanding",
    "domains": [
      "ocr",
      "systems-engineering"
    ],
    "disciplines": [
      "language-perception",
      "systems-engineering"
    ],
    "statusLabel": "Research draft · not deployed",
    "diagramType": "ftc-struct",
    "summary": "Geometry-first document understanding. A 0.61M-parameter layout model reached 0.5316 mAP versus 0.2899 for the upstream control on a frozen 500-page test sample; table and reading-order hypotheses did not pass.",
    "technicalFocus": [
      "Layout proposal recall",
      "Geometry-first structure",
      "Matched CPU latency",
      "ONNX parity"
    ],
    "caseStudy": {
      "editorialIntro": "FTC-Struct tests which parts of page structure require learning and which are better handled by deterministic geometry. Layout, tables and reading order receive separate budgets and verdicts.",
      "problemQuestion": "Can native compact structure modules approach or exceed established OCR components under explicit parameter budgets?",
      "motivationHypothesis": "Use geometry as a strong prior and add visual evidence where it helps. Compare learned components with parameter-free controls before allocating capacity.",
      "architectureDesign": "Separate layout proposals and classification, row/column table reconstruction, and reading-order scoring.",
      "implementationDetails": "The layout model has 0.61M parameters. ONNX output parity and package loading were verified in the research branch; nothing is integrated into the service.",
      "experimentalMethodology": "Frozen 500-page DocLayNet test sample, document-level table splits, bootstrap intervals, matched idle CPU timing and a direction-aware reading-order control.",
      "resultsObservations": "Layout: 0.5316 mAP [0.4987, 0.5620] vs 0.2899 [0.2729, 0.3218] for upstream PP-DocLayout_plus-L. Matched three-thread timing: 16.5 vs 422.4 ms/page. Table: 0.6736 vs 0.8194 TEDS-Struct, target missed. Order: best learned 0.9544 vs direction-aware XY-cut 1.0000 with oracle direction.",
      "limitationsLessons": "Same dataset family, not domain generalization; the upstream control is not the deployed 11-class fine-tune. Proposal recall remains weak. The table formulation and direction cue need further work.",
      "currentStatus": "Research draft as of December 2026; no checkpoint promoted or service integration. Next: real-document OOD and fair deployment control, proposal recall, column modeling and inferred direction.",
      "references": [
        {
          "label": "FTC-Struct research note",
          "url": "/notes/ftc-struct-geometry-first-document-ocr"
        },
        {
          "label": "FinTech OCR",
          "url": "/work/fintech-ocr"
        },
        {
          "label": "DocLayNet dataset",
          "url": "https://github.com/DS4SD/DocLayNet"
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
    "statusLabel": "Public project",
    "diagramType": "quintet",
    "summary": "Native coding-agent coordination across Pi, Claude Code, Antigravity CLI and Codex: role isolation, selectable workflows, bounded recovery, and verifiable handoffs.",
    "technicalFocus": [
      "Native subagents",
      "Workflow contracts",
      "Independent verification",
      "Coordination overhead"
    ],
    "caseStudy": {
      "editorialIntro": "Quintet succeeds Albert as a coordination system for coding agents.",
      "problemQuestion": "How can a coordinator delegate without losing ownership, context or verification?",
      "motivationHypothesis": "Explicit roles and acceptance criteria make delegated work inspectable; lightweight paths avoid unnecessary ceremony.",
      "architectureDesign": "Coordinator contract, native harness-specific workers, shared skills and selectable workflows.",
      "implementationDetails": "The public installer supports Pi, Claude Code, Antigravity CLI and Codex, checks harness configuration and preserves unmanaged instructions.",
      "experimentalMethodology": "Compare accepted outcomes, coordinator turns, tool calls and verification completeness on identical tasks.",
      "resultsObservations": "Two selectable workflows and native harness support are documented. This establishes implementation scope, not superiority over other orchestrators.",
      "limitationsLessons": "Coordination overhead varies with task scale. Newer workflow and heterogeneous-runtime experiments require separate validation.",
      "currentStatus": "Maintained public project; evaluate efficiency and acceptance across harnesses.",
      "references": [
        {
          "label": "Quintet source",
          "url": "https://github.com/LazyGreed/quintet"
        },
        {
          "label": "Measuring coordination overhead",
          "url": "/notes/measuring-agent-coordination-overhead"
        },
        {
          "label": "Historical predecessor",
          "url": "/work/albert"
        }
      ]
    },
    "repositoryUrl": "https://github.com/LazyGreed/quintet",
    "repositoryNote": "Public GitHub repository",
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
    "statusLabel": "Applied engineering · restricted source",
    "diagramType": "khmerocr-portal",
    "summary": "Document upload, asynchronous OCR progress, correction and export workflows connecting Khmer–English recognition to a browser application.",
    "technicalFocus": [
      "Human review",
      "Asynchronous OCR jobs",
      "Structured exports",
      "Operational reliability"
    ],
    "caseStudy": {
      "editorialIntro": "An OCR model becomes useful when users can submit documents, inspect output and repair mistakes.",
      "problemQuestion": "How can recognition errors become editable, recoverable document workflows?",
      "motivationHypothesis": "Separate inference from review so corrections, quotas and job failures are understandable.",
      "architectureDesign": "Browser upload, asynchronous progress, result review, correction and export connected to an OCR service.",
      "implementationDetails": "Vue and TypeScript support user and administration flows; the portal does not execute inference.",
      "experimentalMethodology": "Test upload-to-export paths, API compatibility, malformed input and job recovery.",
      "resultsObservations": "The documented application supports upload, progress, review, correction, export and diagnostics. No adoption or production-quality numbers claimed.",
      "limitationsLessons": "Model quality and UI reliability are distinct. Proposed backend integration is not a deployed feature.",
      "currentStatus": "Maintained application work; integration workstreams require separate verification.",
      "references": [
        {
          "label": "FinTech OCR engine",
          "url": "/work/fintech-ocr"
        },
        {
          "label": "Source repository",
          "note": "Access restricted."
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
    "statusLabel": "Applied engineering · restricted source",
    "diagramType": "ai-portal",
    "summary": "An institutional AI service and content platform, connecting AI capabilities with a maintainable application and administration surface.",
    "technicalFocus": [
      "Service interfaces",
      "Content management",
      "Application integration",
      "Access boundaries"
    ],
    "caseStudy": {
      "editorialIntro": "AI Portal makes AI-oriented services discoverable through an application and management interface.",
      "problemQuestion": "How can AI services and resources evolve without coupling the UI to each model?",
      "motivationHypothesis": "Use explicit service and application boundaries.",
      "architectureDesign": "Web application and administration surface with persistent data storage.",
      "implementationDetails": "Laravel application and frontend build workflow; high-level public-facing description only.",
      "experimentalMethodology": "Check content workflows, navigation, access control and service integration independently.",
      "resultsObservations": "The repository contains application and management surfaces. No adoption, throughput or business metrics are reported.",
      "limitationsLessons": "Planned additions are not delivered features; verify end-to-end before release.",
      "currentStatus": "Ongoing applied engineering; source restricted.",
      "references": [
        {
          "label": "Related OCR application",
          "url": "/work/khmerocr-portal"
        },
        {
          "label": "Source repository",
          "note": "Access restricted."
        }
      ]
    }
  },
  {
    "slug": "eidavyr",
    "index": "13",
    "title": "Eidavyr",
    "category": "Machine Learning / Language Model Research",
    "domains": [
      "predictive-memory"
    ],
    "disciplines": [
      "memory-learning"
    ],
    "statusLabel": "Early research · no capability claim",
    "diagramType": "eidavyr",
    "summary": "Investigating composable learned weight programs for compact language models, with operator checks, synthetic pilots and matched language-model baselines.",
    "technicalFocus": [
      "Weight programs",
      "Composition and reversibility",
      "Byte-level modeling",
      "Baseline controls"
    ],
    "caseStudy": {
      "editorialIntro": "Eidavyr asks whether learned parameter programs can become a measurable interface for model behavior.",
      "problemQuestion": "Can a jointly learned operator basis and program writer compose useful behavior without reproducing an explicit ledger?",
      "motivationHypothesis": "Separate operator correctness from mechanism utility and broad language competence.",
      "architectureDesign": "Affine and homogeneous operators, ordered composition, reversible changes and learned writer experiments.",
      "implementationDetails": "Initial operator checks, development-only late-binding pilot and bounded English byte-decoder fit have been reported.",
      "experimentalMethodology": "Use exact and n-gram controls, disjoint evaluation and explicit phase gates.",
      "resultsObservations": "The learned pilot did not establish superiority over an exact ledger; the bounded language instrument trails its matched n-gram control.",
      "limitationsLessons": "Synthetic grammar fits are not general language competence. Development results do not establish transfer.",
      "currentStatus": "Early research; no general-model comparison or capability claim.",
      "references": [
        {
          "label": "Controls before model capacity",
          "url": "/notes/controls-before-model-capacity"
        },
        {
          "label": "Related memory research",
          "url": "/work/pmm"
        }
      ]
    }
  },
  {
    "slug": "agyva",
    "index": "14",
    "title": "Agyva",
    "category": "Systems Engineering / Local AI Tooling",
    "domains": [
      "developer-tooling",
      "systems-engineering"
    ],
    "disciplines": [
      "agents-tooling",
      "systems-engineering"
    ],
    "statusLabel": "Public utility",
    "diagramType": "agyva",
    "summary": "Unofficial Antigravity CLI profile and quota manager with local credential protection and recovery mechanisms.",
    "technicalFocus": [
      "Local credential protection",
      "Crash-safe state",
      "Quota visibility",
      "Platform boundaries"
    ],
    "caseStudy": {
      "editorialIntro": "Agyva is a local utility for managing existing CLI profiles and observing quota information.",
      "problemQuestion": "How can local CLI configuration be inspectable and recoverable without compromising credentials?",
      "motivationHypothesis": "Explicit profile state, vault protection and recovery checkpoints.",
      "architectureDesign": "Local vault, profile configuration, quota observation and journaled switching.",
      "implementationDetails": "The public README describes AES-256-GCM snapshots and crash-safe checkpoints.",
      "experimentalMethodology": "Exercise recovery, configuration isolation and platform-specific credential storage.",
      "resultsObservations": "Linux is tested locally per repository; macOS and Windows support is implemented and CI-configured but unverified locally on hardware.",
      "limitationsLessons": "Third-party tools and account rotation are unsupported on consumer plans per vendor FAQ. The utility does not bypass limits or suspensions.",
      "currentStatus": "Public utility; use only where permitted by the upstream service.",
      "references": [
        {
          "label": "Agyva source and security model",
          "url": "https://github.com/0x1d1e/agyva"
        }
      ]
    },
    "repositoryUrl": "https://github.com/0x1d1e/agyva",
    "repositoryNote": "Public GitHub repository"
  },
  {
    "slug": "khmer-decision-lab",
    "index": "15",
    "title": "Khmer Decision Lab",
    "category": "Machine Learning / Low-Resource NLP",
    "domains": [
      "predictive-memory"
    ],
    "disciplines": [
      "memory-learning",
      "language-perception"
    ],
    "statusLabel": "Experimental research",
    "diagramType": "khmer-decision-lab",
    "summary": "Compact models for scoring candidate answers in Khmer, evaluated with specialist controls, calibration and cross-task transfer tests.",
    "technicalFocus": [
      "Candidate scoring",
      "Calibration",
      "Transfer evaluation",
      "Specialist controls"
    ],
    "caseStudy": {
      "editorialIntro": "Khmer Decision Lab studies lightweight candidate-answer scoring rather than unrestricted generation.",
      "problemQuestion": "Can compact Khmer text models transfer decision behavior across tasks?",
      "motivationHypothesis": "Separate classification performance from calibration and cross-task transfer.",
      "architectureDesign": "Text encoders score fixed candidates; compare frozen, head-only, full fine-tuning and multitask settings.",
      "implementationDetails": "Experiments include candidate-count and order sensitivity, cross-task transfer and specialist controls.",
      "experimentalMethodology": "Pin dataset revisions, compare matched controls and preserve negative or exploratory outcomes.",
      "resultsObservations": "The record includes completed baselines and fine-tuning experiments; exploratory frozen-transfer primary hypothesis was not supported.",
      "limitationsLessons": "Fixed-candidate scoring is not general language generation; one task cannot establish broad transfer.",
      "currentStatus": "Experimental research, not a released benchmark or product.",
      "references": [
        {
          "label": "Controls before model capacity",
          "url": "/notes/controls-before-model-capacity"
        },
        {
          "label": "Source repository",
          "note": "Access restricted."
        }
      ]
    }
  }
];
