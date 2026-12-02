import type { Project } from '../types/portfolio';
import { additionalProjects } from './additionalProjects';

const foundationalProjects: Project[] = [
  {
    "slug": "fintech-ocr",
    "index": "01",
    "title": "FinTech OCR",
    "category": "Document AI / Computer Vision",
    "domains": [
      "ocr",
      "systems-engineering"
    ],
    "disciplines": [
      "language-perception",
      "systems-engineering"
    ],
    "statusLabel": "Implemented toolkit · private source",
    "tagline": "Making Khmer documents machine-readable.",
    "summary": "A complete optical character recognition (OCR) toolkit that turns scanned Khmer and English pages into editable text, tables and structured documents. Six interchangeable recognition architectures support training, research and efficient local inference.",
    "technicalFocus": [
      "Khmer–English recognition",
      "Page layout and tables",
      "Compact CPU models",
      "Structured exports"
    ],
    "highlights": [
      {
        "value": "6",
        "label": "Recognition architectures",
        "detail": "One training and inference interface for six model families."
      },
      {
        "value": "~1.25M",
        "label": "Compact recognizer parameters",
        "detail": "Version 6 including its output head for a small Khmer–English vocabulary."
      },
      {
        "value": "3",
        "label": "Structured output formats",
        "detail": "Markdown, HTML and machine-readable JSON."
      }
    ],
    "diagramType": "fintech-ocr",
    "caseStudy": {
      "editorialIntro": "Optical character recognition converts images of text into machine-readable characters. In Cambodia, a document may contain stacked Khmer consonants, vowels above and below a line, English names, columns and tables. FinTech OCR is a general document engine built around these challenges, not a financial-data extractor.",
      "problemQuestion": "Reading an isolated line and understanding an entire page are different problems. If a crop removes a Khmer subscript, the recognizer cannot reliably recover it. If a table is flattened into a string, its meaning can disappear even when every character is correct.",
      "motivationHypothesis": "The project separates training, recognition, document structure and deployment. This makes controlled model comparisons possible and allows a smaller model to replace one stage without rewriting the whole application.",
      "architectureDesign": "An image passes through orientation correction and text-region detection. The recognizer reads cropped lines, while page-layout and table models recover regions and cells. Reading-order algorithms arrange the content into a meaningful sequence. Open Neural Network Exchange (ONNX) exports allow inference without the training framework.",
      "implementationDetails": "The six model families span convolutional and Transformer-based architectures, established PaddleOCR visual sequence models and an original compact convolutional design, v6. Version 6 preserves vertical detail with a 96-pixel grayscale input, grouped row attention and depthwise squeeze-and-excitation blocks. Connectionist temporal classification (CTC) learns a text sequence without manually aligning each character to a pixel region. Model metadata carries the required architecture and normalization settings. Optional Rust acceleration and an interactive testing interface support the toolkit.",
      "experimentalMethodology": "Evaluate reference crops and predicted crops separately; measure character error rate and document structure against fixed reference labels. Keep vocabulary, normalization, hardware and timing boundaries comparable. Use synthetic data from OCR Foundry for training and separately admitted real documents to assess generalization.",
      "resultsObservations": "The implemented system supports six recognition architectures, line and page inference, layout and tables, and three export formats. The compact v6 configuration uses about 1.25 million parameters including a small-vocabulary head. This is not an accuracy ranking. FTC-Struct provides a separate measured evaluation of a compact layout model.",
      "limitationsLessons": "Efficiency does not guarantee accuracy. Layout weights must be acquired and exported separately, and rare scripts, clipped marks and complex tables require dedicated evaluation. The toolkit is installed from a source checkout, not PyPI.",
      "currentStatus": "Maintained document-AI engineering. Continue improving recognition and structure through controlled comparisons and integrate only models that demonstrate acceptable quality and runtime.",
      "references": [
        {
          "label": "How efficient Khmer recognition works",
          "url": "/notes/designing-efficient-khmer-ocr-architectures",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "FTC-Struct: the document-layout experiments",
          "url": "/notes/ftc-struct-geometry-first-document-ocr",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "How synthetic OCR data is made",
          "url": "/notes/synthetic-ocr-data-and-provenance",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "FinTech OCR model and inference documentation, reviewed 1 December 2026. This case summarizes the design without requiring private code access."
        }
      ]
    },
    "featuredRank": 1
  },
  {
    "slug": "ocr-foundry",
    "index": "02",
    "title": "OCR Foundry",
    "category": "Machine Learning / Data Engineering",
    "domains": [
      "ocr",
      "developer-tooling"
    ],
    "disciplines": [
      "language-perception",
      "agents-tooling"
    ],
    "statusLabel": "Public open-source package",
    "tagline": "Creating the training data that real documents demand.",
    "summary": "A synthetic-data and independent evaluation toolkit for text recognition. It renders licensed text into labeled images, simulates capture conditions and preserves the evidence needed to reproduce a dataset.",
    "technicalFocus": [
      "Multilingual rendering",
      "Image degradation",
      "Reproducible data",
      "Offline evaluation"
    ],
    "highlights": [
      {
        "value": "28",
        "label": "Image transformations",
        "detail": "Controlled changes in visual rendering and capture."
      },
      {
        "value": "66",
        "label": "Document templates",
        "detail": "Optional browser-based document synthesis."
      },
      {
        "value": "0.2.2",
        "label": "Source-tree version",
        "detail": "Public Python package; published version may differ."
      }
    ],
    "diagramType": "ocr-foundry",
    "caseStudy": {
      "editorialIntro": "Text recognition models require images paired with correct transcripts. For Khmer and other languages with limited labeled data, acquiring enough diverse real examples is difficult. OCR Foundry turns licensed text and fonts into training images while preserving the correct labels.",
      "problemQuestion": "The challenge is not simply drawing letters. Khmer marks must shape together, tall clusters must not be clipped, and variations of the same sentence should not leak across training and test partitions.",
      "motivationHypothesis": "I separated data synthesis from model evaluation so researchers can vary a font, distortion or normalization policy while keeping the scoring process fixed.",
      "architectureDesign": "The pipeline reads text and fonts, normalizes the reference, shapes the complete line or mixed-script spans, renders it, applies transformations and writes the image with its transcript. Separate modules compose pages and simulated captures. An independent evaluator scores predictions without loading the recognizer.",
      "implementationDetails": "The package supports mixed-script font selection, whole-line multilingual shaping, variable heights, 28 augmentations, optional Rust acceleration and raw or LMDB storage. Its browser interface includes data inspection, page composition, 3D Capture Lab, Spectrify Physics Lab and optional 66-template document synthesis.",
      "experimentalMethodology": "Split source units before rendering variants. Record source and font hashes, normalization, configuration and random seeds; inspect glyph ink for clipping. Evaluate real documents separately from generator development.",
      "resultsObservations": "The public package provides reproducible data generation and offline evaluation. The current source tree is version 0.2.2. Seeded output is reproducible across worker counts under fixed inputs, fonts, software and runtime. These implementation facts do not establish an accuracy gain by themselves.",
      "limitationsLessons": "Synthetic data cannot cover every capture condition. A seed does not fix changed font or software versions, and genuine document images require appropriate rights and independent references.",
      "currentStatus": "Public implementation and package installation are available. Future generator improvements should address measured gaps on real-document benchmarks.",
      "references": [
        {
          "label": "OCR Foundry source and documentation",
          "url": "https://github.com/0x1d1e/ocr-foundry",
          "note": "Public implementation and examples."
        },
        {
          "label": "Python package",
          "url": "https://pypi.org/project/ocr-foundry/",
          "note": "Install using pip; see package listing for release version."
        },
        {
          "label": "How synthetic OCR data is made",
          "url": "/notes/synthetic-ocr-data-and-provenance",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "How efficient Khmer recognition works",
          "url": "/notes/designing-efficient-khmer-ocr-architectures",
          "note": "Read the complete explanation, methods and evidence."
        }
      ]
    },
    "repositoryUrl": "https://github.com/0x1d1e/ocr-foundry",
    "repositoryNote": "View source on GitHub"
  },
  {
    "slug": "murmur",
    "index": "03",
    "title": "Murmur",
    "category": "AI Agents / Software Reliability",
    "domains": [
      "agent-systems",
      "developer-tooling"
    ],
    "disciplines": [
      "agents-tooling"
    ],
    "statusLabel": "Controlled studies · research extension",
    "tagline": "Does a second AI agent actually help fix a bug?",
    "summary": "An experiment in which one AI agent diagnoses a software failure and another repairs it. A strict communication limit tests whether structured cooperation improves actual repair outcomes over giving a single agent the buggy code.",
    "technicalFocus": [
      "Agent communication",
      "Strict message limit",
      "Hidden software tests",
      "Controlled comparisons"
    ],
    "highlights": [
      {
        "value": "2,048 B",
        "label": "Message limit",
        "detail": "UTF-8 byte budget between debugger and fixer."
      },
      {
        "value": "10/12 vs 9/12",
        "label": "Resolved blocks",
        "detail": "Source-only versus structured diagnosis in the retry-controlled test."
      },
      {
        "value": "No gain",
        "label": "Study conclusion",
        "detail": "Repair-quality advantage was not established in the tested conditions."
      }
    ],
    "diagramType": "murmur",
    "caseStudy": {
      "editorialIntro": "Multi-agent coding sounds promising: one model investigates a failure, another fixes it. Murmur treats the assumption that two agents are better than one as a scientific question rather than a feature claim.",
      "problemQuestion": "A diagnosis can repeat information already present in the code, omit a decisive clue, or send the repair agent in the wrong direction. The question is whether extra communication is worth its additional inference cost.",
      "motivationHypothesis": "Compare repair quality, not how convincing the diagnosis sounds. Structured messages, ordinary prose, blank messages and raw evidence provide different controls for testing the value of the transmitted information.",
      "architectureDesign": "The debugger sees failing code and diagnostic output. It passes at most 2,048 UTF-8 bytes through a validated channel. The repair agent sees the code and permitted message, but not the diagnostic tools or hidden tests. Patches are evaluated in an isolated environment.",
      "implementationDetails": "The structured format contains five fields: failure category, location, evidence, uncertainty and constraints. The runner rejects empty or oversized messages and restricts information copied directly from logs. The source-only and blank-message controls help distinguish a useful diagnosis from mere framing.",
      "experimentalMethodology": "Repeated task blocks compare the same failures across conditions. Record resolved blocks, individual test outcomes, retries, rejected messages and resource cost. Provider-enforced JSON structure and the independent byte limit are different properties.",
      "resultsObservations": "On 17 November, source-only repair resolved 10/12 blocks, structured diagnosis 9/12, and a blank structured message 10/12. A conditional hard subset also showed no established benefit. The clean-fixture raw-excerpt screen was negative. Schema enforcement improved format compliance but did not guarantee the byte cap.",
      "limitationsLessons": "These results apply to small, selected software failures and particular model and protocol settings. Larger cross-file bugs or noisy diagnostics might make a handoff more useful; those conditions require a new controlled test.",
      "currentStatus": "The repair-quality and clean-fixture tracks are closed without an established improvement. The research provides a way to assess communication and avoid spending extra calls on unsupported assumptions.",
      "references": [
        {
          "label": "The experiments in AI-agent communication",
          "url": "/notes/investigating-bounded-communication-between-ai-agents",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "The cost of coordinating AI agents",
          "url": "/notes/measuring-agent-coordination-overhead",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "Controlled Murmur study summaries from 17–18 November 2026; reported outcomes, not a new experiment."
        }
      ]
    }
  },
  {
    "slug": "pmm",
    "index": "04",
    "title": "PMM",
    "category": "Machine Learning / Efficient Language Models",
    "domains": [
      "predictive-memory"
    ],
    "disciplines": [
      "memory-learning"
    ],
    "statusLabel": "Research · coding direction active",
    "tagline": "Can compact models remember and act without huge context windows?",
    "summary": "Research into small language models and fixed-size memory. Earlier experiments measured Khmer byte prediction; the active direction investigates locally runnable models for bounded, independently verified code edits.",
    "technicalFocus": [
      "Recurrent models",
      "Equal-memory controls",
      "Byte prediction",
      "Verified code repair"
    ],
    "highlights": [
      {
        "value": "1–5M",
        "label": "Earlier model parameter range",
        "detail": "Small recurrent, Transformer and state-space backbones."
      },
      {
        "value": "0.7584",
        "label": "Eight-pass overall bits per byte",
        "detail": "Selective state-space model on the reported Khmer test; lower is better."
      },
      {
        "value": "Coding",
        "label": "Current research direction",
        "detail": "Bounded edits checked independently; not a released coding assistant."
      }
    ],
    "diagramType": "pmm",
    "caseStudy": {
      "editorialIntro": "Large language models often revisit a growing text history to use earlier information. PMM investigates whether a small model can instead retain useful information in a fixed-size state, reducing the resources needed to operate locally.",
      "problemQuestion": "An explicit memory can look helpful simply because it gives the model more storage. The difficult comparison is whether it uses the same persistent bytes better than a larger ordinary recurrent state.",
      "motivationHypothesis": "Compare ordinary recurrent networks, selective state-space models and explicit read/write memory under matched resources. A learned memory policy should earn its complexity against recency, random selection and wider recurrent controls.",
      "architectureDesign": "Earlier experiments predict UTF-8 bytes in Khmer text using gated recurrent units (GRUs), Transformers and selective state-space models. The latter update state using input-dependent transitions. Memory mechanisms are evaluated on positions where relevant information appeared far earlier.",
      "implementationDetails": "The framework supports shared model construction, training, evaluation and memory experiments. Its active coding track targets an English-language model that selects and performs bounded software edits, using independent executable tests to determine correctness.",
      "experimentalMethodology": "Bits per byte measures the average negative log probability of the correct next byte. Lower is better. The recorded scores use the real preceding text, rather than generated history. Compare matched training exposure and persistent state, and distinguish recurrence-selected slices from the entire test.",
      "resultsObservations": "At about eight passes, three-seed test means were 0.8399 for GRU, 0.7584 for selective state space and 0.8501 for Transformer. In the one-pass study, explicit memory beat a windowed GRU but lost to a wider GRU. Pooled reads failed against an equal-byte control. A gated-copy observation fell short of its locked margin and covered only selected recurrence positions.",
      "limitationsLessons": "Teacher-forced prediction is not a demonstration of general reasoning, long-context recall or useful code repair. The coding direction also faces a strong deterministic enumerator that can solve mechanical edits without a neural model.",
      "currentStatus": "The earlier Khmer experiments remain valuable evidence. The active deliverable is coding-first, with advancement contingent on beating strong controls at bounded cost.",
      "references": [
        {
          "label": "How small models remember",
          "url": "/notes/experiments-in-predictive-memory",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Why simple baselines matter",
          "url": "/notes/controls-before-model-capacity",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "PMM results and coding-track decision, reviewed 1 December 2026. Broad language or coding capabilities are not established."
        }
      ]
    }
  },
  {
    "slug": "kanade",
    "index": "06",
    "title": "Kanade",
    "category": "Systems Engineering / Desktop Interfaces",
    "domains": [
      "systems-engineering",
      "developer-tooling"
    ],
    "disciplines": [
      "systems-engineering",
      "agents-tooling"
    ],
    "statusLabel": "Public · pre-1.0 personal project",
    "tagline": "A desktop interface that changes shape with the task.",
    "summary": "A native Rust desktop shell for the niri and Umbriel Linux environments. An adaptive island displays notifications, media and other ongoing activities, then returns to a minimal resting form.",
    "technicalFocus": [
      "Adaptive desktop interface",
      "Native GPU rendering",
      "Event-driven updates",
      "System integration"
    ],
    "highlights": [
      {
        "value": "1",
        "label": "Island per monitor",
        "detail": "One adaptive surface for ambient information and active tasks."
      },
      {
        "value": "1/min",
        "label": "Resting frame cadence",
        "detail": "Documented when the clock and battery are visible."
      },
      {
        "value": "Rust",
        "label": "Implementation",
        "detail": "Custom Wayland and Vulkan rendering runtime."
      }
    ],
    "diagramType": "kanade",
    "caseStudy": {
      "editorialIntro": "Kanade is a personal Linux desktop project built around a single adaptive surface rather than a permanent row of widgets. It makes relevant activity visible when needed, then returns to a quieter resting state.",
      "problemQuestion": "Traditional status bars, notifications and controls can compete for attention and space. Unifying them requires a consistent interaction model, support for simultaneous activities and economical rendering.",
      "motivationHypothesis": "The design represents events as interface-state transitions. A new activity changes the island's shape; hovering reveals details, and a click or shortcut opens a full interactive surface.",
      "architectureDesign": "The Rust application uses a custom Wayland layer-shell and Vulkan GPU runtime. It receives system events, selects a presentation and redraws when content changes. Notifications, dock, lock screen and hardware feedback are part of the same shell.",
      "implementationDetails": "Presentations include Rest, Compact, Split, Peek and Expanded, with satellite indicators for other ongoing activities. The Rest form draws once per minute when showing time and battery. Scripting interfaces connect the shell to supported Linux environments.",
      "experimentalMethodology": "Test activity transitions, keyboard interaction, concurrent events, idle redraw behavior and compatibility with the supported desktop environment. The project does not publish a comparative battery-life benchmark.",
      "resultsObservations": "The public implementation demonstrates a native event-driven desktop interface. The resting frame cadence describes behavior, not measured energy savings relative to other shells.",
      "limitationsLessons": "Kanade is explicitly pre-1.0 and intended for a personal desktop setup. Configuration and behavior can change; broad compatibility, stability and support are not promised.",
      "currentStatus": "Public experimental project, with installation instructions and known limitations available in its documentation.",
      "references": [
        {
          "label": "Kanade source and documentation",
          "url": "https://github.com/0x1d1e/kanade",
          "note": "Public implementation and supported environments."
        }
      ]
    },
    "repositoryUrl": "https://github.com/0x1d1e/kanade",
    "repositoryNote": "View source on GitHub"
  },
  {
    "slug": "khmer-asr",
    "index": "07",
    "title": "Khmer ASR",
    "category": "Speech Recognition / Language Technology",
    "domains": [
      "speech-recognition",
      "systems-engineering"
    ],
    "disciplines": [
      "language-perception",
      "systems-engineering"
    ],
    "statusLabel": "Research prototype · accuracy gate not met",
    "tagline": "Building speech recognition around Khmer speakers.",
    "summary": "An experimental automatic speech recognition (ASR) pipeline for spoken Khmer and mixed Khmer–English utterances, designed to compare compact architectures, consistent text representations and efficient CPU deployment.",
    "technicalFocus": [
      "Khmer speech transcription",
      "Mixed-language input",
      "Text-unit experiments",
      "CPU deployment"
    ],
    "highlights": [
      {
        "value": "4",
        "label": "Tokenization alternatives",
        "detail": "Characters, clusters and two kinds of subword grouping."
      },
      {
        "value": "INT8",
        "label": "Deployment preflight",
        "detail": "Quantized random-initialization candidates on CPU."
      },
      {
        "value": "59.2%",
        "label": "Whisper adaptation CER",
        "detail": "Reported Khmer FLEURS result; not usable or a passed gate."
      }
    ],
    "diagramType": "khmer-asr",
    "caseStudy": {
      "editorialIntro": "Automatic speech recognition turns audio into written text. A Khmer-first model needs to handle Khmer sounds and orthography while preserving the English names and technical terms that may appear in the same sentence.",
      "problemQuestion": "Models trained across many languages can be expensive or unreliable on underrepresented speech. The challenge is to identify which acoustic architecture and text representation improve Khmer transcription under a realistic deployment budget.",
      "motivationHypothesis": "Compare compact encoders and tokenizers rather than selecting an architecture by reputation. A successful export or fast random-initialized model establishes runtime feasibility, not recognition quality.",
      "architectureDesign": "Audio is converted into log-mel time-frequency features, passed through an acoustic encoder, and decoded into text units. Candidate encoders include Zipformer and convolutional alternatives. CTC and a recurrent neural network transducer (RNN-T) offer distinct alignment and decoding approaches.",
      "implementationDetails": "The V2 implementation trains CTC or joint CTC/RNN-T models, exports ONNX graphs and measures integer-quantized CPU candidates. Four tokenizer options cover codepoints, orthographic clusters and subword variants. Word segmentation remains a separate unimplemented output.",
      "experimentalMethodology": "Measure character and cluster error rates on independent real-speech data using a fixed normalization policy. Compare pure Khmer and mixed-language utterances separately. Measure processing time relative to audio duration, without mistaking synthetic runtime tests for accuracy.",
      "resultsObservations": "The Phase 0 skeleton runs on synthetic input. A reported Whisper medium low-rank adaptation on Khmer FLEURS reached 0.592045 strict character error rate (about 59.2%), not usable. The large-v3 zero-shot run collapsed and is not a recognition score. Zipformer remains a research candidate.",
      "limitationsLessons": "Aligned audio, conversational language mixing and independent evaluation data remain major constraints. No custom architecture has cleared a real-speech recognition gate.",
      "currentStatus": "V2 research prototype. Next, establish a controlled real-speech baseline and compare encoders and tokenizers on accuracy and resource use.",
      "references": [
        {
          "label": "Research on Khmer language and speech",
          "url": "/notes/language-technologies-for-underrepresented-scripts",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "Khmer ASR V2 specification and reported Phase 0/FLEURS evaluations, reviewed 1 December 2026."
        }
      ]
    }
  },
  {
    "slug": "khmer-tts",
    "index": "08",
    "title": "Khmer TTS",
    "category": "Speech Synthesis / Language Technology",
    "domains": [
      "speech-synthesis"
    ],
    "disciplines": [
      "language-perception"
    ],
    "statusLabel": "Research prototype · not release-ready",
    "tagline": "Teaching a small model to speak intelligible Khmer.",
    "summary": "A text-to-speech research project exploring Khmer pronunciation, word boundaries, mixed-language input and compact audio generation. Current diagnostic experiments identify why the prototype fails to speak intelligibly.",
    "technicalFocus": [
      "Pronunciation and word boundaries",
      "Timing",
      "Acoustic prediction",
      "Listening evaluation"
    ],
    "highlights": [
      {
        "value": "40,000",
        "label": "Training updates per arm",
        "detail": "Cluster-step and word-step models trained on 69 clips."
      },
      {
        "value": "1/5",
        "label": "Held-out listening ratings",
        "detail": "Both arms received 1/5 on all eight held-out items in a one-rater check."
      },
      {
        "value": "Not ready",
        "label": "Release status",
        "detail": "No intelligible speech release is claimed."
      }
    ],
    "diagramType": "khmer-tts",
    "caseStudy": {
      "editorialIntro": "Text-to-speech (TTS) turns written language into audio. For Khmer, the system must resolve pronunciation, word boundaries, vowel length and timing, while handling English terms and numerals.",
      "problemQuestion": "A waveform can sound speech-like without containing the intended words. The challenge is to isolate failures in the linguistic front end, acoustic prediction, timing supervision and waveform generation.",
      "motivationHypothesis": "Compare representations at the cluster and word levels. Give the final waveform generator real acoustic features as a diagnostic, so its limitations can be distinguished from those of the prediction model.",
      "architectureDesign": "The front end normalizes text and represents pronunciation. An acoustic model predicts a mel spectrogram, a time-frequency description of sound, and a neural vocoder converts that representation into waveform samples.",
      "implementationDetails": "The experimental word-step model contextualizes cluster representations and pools them by word, estimating duration and frame position. Alignment spans supply timing supervision. The project retains a non-speaking runtime skeleton as a baseline.",
      "experimentalMethodology": "Use human listening, transcription against the intended text and a reference-feature vocoder diagnostic. Define intelligibility, naturalness and speaker-match criteria before claiming a release.",
      "resultsObservations": "After 40,000 updates per arm on 69 clips, both models scored 1/5 on all eight held-out items in a one-rater check. Fifteen unassisted syntheses had 100% character error rate. Real-mel vocoder copies received 3/5 and 1.1% human-verified assisted CER. Assistance conditions differ, so this is a diagnostic rather than a controlled accuracy ranking.",
      "limitationsLessons": "The acoustic prediction and its alignment supervision remain possible causes; the study cannot separate them. The listening cohort is small, and release acceptance criteria have not yet been set.",
      "currentStatus": "Experimental research only. First demonstrate intelligible held-out speech, then evaluate pronunciation, naturalness and efficiency.",
      "references": [
        {
          "label": "Research on Khmer language and speech",
          "url": "/notes/language-technologies-for-underrepresented-scripts",
          "note": "Read the complete explanation, methods and evidence."
        },
        {
          "label": "Evidence basis",
          "note": "Khmer TTS experimental backend and recorded listening check, reviewed 1 December 2026."
        }
      ]
    }
  }
];

export const projects: Project[] = [...foundationalProjects, ...additionalProjects];
