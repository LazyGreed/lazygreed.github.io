import { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    slug: 'fintech-ocr',
    index: '01',
    title: 'FinTech OCR',
    category: 'Language Technology / Computer Vision',
    domains: ['ocr', 'systems-engineering'],
    disciplines: ['language-perception', 'systems-engineering'],
    featuredRank: 1,
    repositoryUrl: 'https://github.com/LazyGreed/fintech-ocr',
    repositoryNote: 'GitHub · LazyGreed/fintech-ocr',
    statusLabel: 'Open-Source Toolkit',
    diagramType: 'fintech-ocr',
    summary:
      'A lightweight Khmer–English OCR and document-understanding toolkit, exploring efficient recognition architectures, page structure, reading order, and CPU-first inference.',
    technicalFocus: [
      'Khmer–English Bilingual Recognition',
      'Stacked Glyph & Line Segmentation',
      'Reading Order Reconstruction',
      'CPU-First Inference Runtime',
    ],
    caseStudy: {
      editorialIntro:
        'FinTech OCR is an arbitrary project name for a language-technology and computer-vision toolkit—not a banking or financial product. It investigates how to make bilingual Khmer and English document parsing practical, legible, and fast on ordinary CPU hardware.',
      problemQuestion:
        'Why do general-purpose OCR pipelines struggle on mixed Khmer–English documents, and how much of that failure comes from line segmentation and reading-order assumptions rather than character classification alone?',
      motivationHypothesis:
        'Khmer orthography uses subscript consonants, above/below vowel signs, and zero-space word boundaries, while bilingual documents interleave Latin tokens with different baseline geometry. Treating layout structure, script-aware line cropping, and compact sequence recognition as a unified CPU-conscious pipeline can preserve document meaning without requiring heavy GPU clusters.',
      architectureDesign:
        'The toolkit separates document understanding into inspectable stages: adaptive preprocessing and deskewing, region and text-line detection calibrated for tall Khmer consonant clusters, script-aware sequence recognition, and structural reconstruction that recovers logical reading order across columns and mixed-script lines.',
      implementationDetails:
        'Built around modular pipeline stages so each boundary—preprocessed image, detected polygon, normalized text-line crop, decoded token sequence, and reconstructed document blocks—can be inspected independently. Models and post-processing heuristics are structured to execute cleanly on CPU runtimes with predictable memory overhead.',
      experimentalMethodology:
        'Evaluation pairs synthetic multi-script line renderings with real scanned document layouts containing mixed Khmer prose, numerals, and embedded English terms. Each stage is tested in isolation so segmentation errors are never masked by downstream language heuristics.',
      resultsObservations:
        'Inspecting intermediate bounding boxes confirmed that tight vertical padding tuned for Latin text clips Khmer sub-consonants and upper diacritics, causing avoidable recognition errors. Relaxing vertical line envelopes and separating layout ordering from character decoding substantially clarifies where errors originate.',
      limitationsLessons:
        'Complex multi-column tables, low-contrast scans, and tightly packed footnotes remain challenging for lightweight detectors. Document understanding improves when reading-order logic operates over geometric relationships rather than raw top-to-bottom sorting.',
      currentStatus:
        'Active open-source exploration. Public code and architectural experiments are maintained in the FinTech OCR repository.',
      references: [
        {
          label: 'GitHub Repository — LazyGreed/fintech-ocr',
          url: 'https://github.com/LazyGreed/fintech-ocr',
          note: 'Source code and toolkit structure',
        },
        {
          label: 'Related Field Note: Designing efficient Khmer OCR architectures',
          url: '/notes/designing-efficient-khmer-ocr-architectures',
          note: 'Working draft on script geometry and CPU inference',
        },
      ],
      codeExcerpt: {
        caption: 'Conceptual pipeline interface separating detection, recognition, and layout ordering.',
        language: 'python',
        code: `def parse_document(image, detector, recognizer, order_solver):
    normalized = preprocess_page(image)
    regions = detector.detect_lines(normalized, pad_vertical="khmer-aware")
    decoded = [
        DecodedLine(box=region.box, text=recognizer.decode(region.crop))
        for region in regions
    ]
    return order_solver.reconstruct(decoded)`,
      },
    },
  },
  {
    slug: 'ocr-foundry',
    index: '02',
    title: 'OCR Foundry',
    category: 'Language Technology / OCR Tooling',
    domains: ['ocr', 'developer-tooling'],
    disciplines: ['language-perception', 'agents-tooling'],
    repositoryUrl: 'https://github.com/0x1d1e/ocr-foundry',
    repositoryNote: 'GitHub · 0x1d1e/ocr-foundry',
    statusLabel: 'OCR Engineering Workspace',
    diagramType: 'ocr-foundry',
    summary:
      'A focused workspace and engineering foundry for OCR dataset curation, synthetic line rendering, pipeline experimentation, and structured error inspection.',
    technicalFocus: [
      'Synthetic Script Rendering',
      'Dataset & Label Verification',
      'Modular Pipeline Prototyping',
      'Recognition Error Inspection',
    ],
    caseStudy: {
      editorialIntro:
        'OCR Foundry provides a repeatable engineering environment for building, probing, and refining optical character recognition models and data pipelines before packaging them into inference toolkits.',
      problemQuestion:
        'How can OCR iteration stay disciplined when failures stem simultaneously from font rendering quirks, noisy ground-truth labels, and detector-recognizer mismatches?',
      motivationHypothesis:
        'Treating data preparation, synthetic script generation, and stage-by-stage error inspection as first-class tooling surfaces subtle orthographic and layout bugs early rather than burying them under aggregate training runs.',
      architectureDesign:
        'Organizes OCR experimentation into composable foundry stages: sample generation and canonical Unicode normalization, crop validation, recognizer prototyping, and side-by-side failure inspection.',
      implementationDetails:
        'Separates experiment configuration and data validation from model definitions so synthetic stress cases—such as stacked Khmer clusters, mixed Latin numerals, and tight line spacing—can be reproduced deterministically.',
      experimentalMethodology:
        'Focuses on controlled diagnostic slices that isolate specific orthographic patterns and bounding-box edge cases before scaling to broader document collections.',
      resultsObservations:
        'Inspecting normalized ground-truth pairs alongside rendered crops exposes Unicode ordering inconsistencies and font-clipping defects immediately.',
      limitationsLessons:
        'Synthetic rendering captures typographic geometry cleanly but must be paired with real scanned noise patterns to reflect physical document degradation.',
      currentStatus:
        'Maintained in the OCR Foundry repository alongside related OCR exploration.',
      references: [
        {
          label: 'GitHub Repository — 0x1d1e/ocr-foundry',
          url: 'https://github.com/0x1d1e/ocr-foundry',
          note: 'Repository (availability may vary between private and public)',
        },
        {
          label: 'Related Field Note: Designing efficient Khmer OCR architectures',
          url: '/notes/designing-efficient-khmer-ocr-architectures',
          note: 'Working draft on script geometry and normalization',
        },
      ],
    },
  },
  {
    slug: 'murmur',
    index: '03',
    title: 'Murmur',
    category: 'AI Agents / Experimental Systems',
    domains: ['agent-systems', 'developer-tooling'],
    disciplines: ['agents-tooling'],
    featuredRank: 2,
    repositoryUrl: 'https://github.com/0x1d1e/murmur',
    repositoryNote: 'GitHub · 0x1d1e/murmur',
    statusLabel: 'Experimental Framework',
    diagramType: 'murmur',
    summary:
      'An experimental framework investigating compact communication between isolated debugging and fixing agents.',
    technicalFocus: [
      'Role Isolation (Debugger vs. Fixer)',
      'Bounded Message Schemas',
      'Failure-to-Patch Handoffs',
      'Context Entropy Reduction',
    ],
    caseStudy: {
      editorialIntro:
        'Murmur asks what happens when debugging and code repair are split across strictly isolated agents that are only permitted to communicate through compact, structured messages.',
      problemQuestion:
        'Does forcing an explicit, size-bounded handoff between a diagnostic agent and a repair agent reduce noise and improve repair focus compared to passing unbounded conversational transcripts?',
      motivationHypothesis:
        'When a single agent accumulates long stack traces, failed guesses, and file reads in one shared context window, subsequent edits often anchor on stale hypotheses. Separating diagnosis from repair—and constraining the channel between them—turns debugging into an explicit interface problem.',
      architectureDesign:
        'Murmur models the repair loop as two distinct actors separated by a narrow channel: a Debugger agent with read/test observation access that emits a compact fault report, and a Fixer agent that receives only that bounded artifact plus targeted file slices to propose a minimal patch.',
      implementationDetails:
        'The communication boundary enforces explicit fields—failing assertion, suspected root cause, relevant symbol spans, and invariant constraints—preventing raw log dumps from leaking across roles. A verification harness runs tests after each Fixer proposal to decide termination or retry.',
      experimentalMethodology:
        'Experiments compare unstructured full-history handoffs against compact schema-constrained handoffs on reproducible test-failure scenarios, observing how message compaction changes patch locality and iteration clarity.',
      resultsObservations:
        'Explicit boundaries force the Debugger to commit to a falsifiable hypothesis before any code is edited. Even when a first patch fails, inspecting the compact message makes it immediately clear whether the fault was misdiagnosed or poorly patched.',
      limitationsLessons:
        'Overly aggressive compression can omit subtle cross-file side effects. Designing the right granularity for bounded messages requires iterative tuning across different failure classes.',
      currentStatus:
        'Active experimental repository exploring multi-agent boundary protocols.',
      references: [
        {
          label: 'GitHub Repository — 0x1d1e/murmur',
          url: 'https://github.com/0x1d1e/murmur',
          note: 'Experimental framework implementation',
        },
        {
          label: 'Related Field Note: Investigating bounded communication between AI agents',
          url: '/notes/investigating-bounded-communication-between-ai-agents',
          note: 'Working draft on structured handoffs',
        },
      ],
      codeExcerpt: {
        caption: 'Illustrative bounded handoff payload passed from Debugger to Fixer.',
        language: 'typescript',
        code: `interface BoundedHandoff {
  failingCheck: string;
  targetFile: string;
  lineRange: [number, number];
  hypothesis: string;
  invariantToPreserve: string;
}`,
      },
    },
  },
  {
    slug: 'pmm',
    index: '04',
    title: 'PMM',
    category: 'Machine Learning / Memory Research',
    domains: ['predictive-memory'],
    disciplines: ['memory-learning'],
    featuredRank: 3,
    repositoryUrl: 'https://github.com/0x1d1e/pmm',
    repositoryNote: 'GitHub · 0x1d1e/pmm',
    statusLabel: 'Research Prototype',
    diagramType: 'pmm',
    summary:
      'Research into predictive memory, recurrent architectures, and learning from sequential data.',
    technicalFocus: [
      'Recurrent State Persistence',
      'Predictive Coding Objectives',
      'Sequential Compression',
      'Memory Slot Gating',
    ],
    caseStudy: {
      editorialIntro:
        'PMM investigates how recurrent architectures can maintain structured, predictive internal memory across sequential inputs rather than relying solely on ever-expanding token buffers.',
      problemQuestion:
        'How should a recurrent state update rule decide what information from an incoming sequence is worth retaining in persistent memory versus discarding as local noise?',
      motivationHypothesis:
        'Attention over full history scales poorly with stream length and blurs the distinction between transient observations and durable state. Training memory updates around next-step prediction error encourages the state vector to preserve only features that matter for future transitions.',
      architectureDesign:
        'PMM explores recurrent update blocks that pair a compressed persistent state with predictive gating. At each step, the model compares its prior expectation against the incoming observation and uses that residual signal to modulate memory retention and write strength.',
      implementationDetails:
        'Implemented as lightweight experimental sequence modules designed for rapid iteration on synthetic and structured temporal tasks, allowing direct inspection of state trajectories, gate activations, and prediction residuals over time.',
      experimentalMethodology:
        'Sequences with delayed dependencies, regime shifts, and distractor tokens are used to probe whether the recurrent state retains distant cues without saturating.',
      resultsObservations:
        'Visualizing per-step state norms alongside prediction residuals reveals clear moments where surprising inputs trigger sharper memory writes while predictable spans leave existing slots undisturbed.',
      limitationsLessons:
        'Small-scale recurrent memory experiments remain sensitive to gradient horizon lengths and initialization scaling. Careful normalization across time steps is essential for stable long-horizon retention.',
      currentStatus:
        'Ongoing research prototype hosted on GitHub.',
      references: [
        {
          label: 'GitHub Repository — 0x1d1e/pmm',
          url: 'https://github.com/0x1d1e/pmm',
          note: 'Predictive memory architecture experiments',
        },
        {
          label: 'Related Field Note: Experiments in predictive memory',
          url: '/notes/experiments-in-predictive-memory',
          note: 'Working draft on recurrent state dynamics',
        },
      ],
      codeExcerpt: {
        caption: 'Conceptual predictive-gated recurrent step (illustrative structure).',
        language: 'python',
        code: `def predictive_step(x_t, h_prev, state_cell):
    x_hat = state_cell.predict_next(h_prev)
    surprise = x_t - x_hat
    gate = state_cell.compute_gate(x_t, surprise, h_prev)
    h_next = (1.0 - gate) * h_prev + gate * state_cell.encode(x_t, h_prev)
    return h_next, surprise`,
      },
    },
  },
  {
    slug: 'albert',
    index: '05',
    title: 'Albert',
    category: 'AI Agents / Workflow Engineering',
    domains: ['agent-systems', 'developer-tooling'],
    disciplines: ['agents-tooling'],
    repositoryUrl: 'https://github.com/LazyGreed/albert',
    repositoryNote: 'GitHub · LazyGreed/albert',
    statusLabel: 'Open-Source Project',
    diagramType: 'albert',
    summary:
      'An open-source project focused on AI-agent workflows, orchestration, and engineering practices.',
    technicalFocus: [
      'Agent Workflow Orchestration',
      'Composable Execution Graphs',
      'Engineering Guardrails',
      'Deterministic Tool Interfaces',
    ],
    caseStudy: {
      editorialIntro:
        'Albert explores practical software engineering patterns for building AI-agent workflows that remain predictable, inspectable, and maintainable as task complexity grows.',
      problemQuestion:
        'How do we structure multi-step agent execution so workflows behave like reliable software pipelines rather than fragile prompt chains?',
      motivationHypothesis:
        'Treating agent steps as typed, composable workflow nodes with explicit preconditions, tool contracts, and failure handling yields systems that engineers can reason about, test, and debug.',
      architectureDesign:
        'Albert organizes agentic execution into orchestrated workflow stages: task intake, context scoping, tool dispatch, verification checks, and structured output assembly.',
      implementationDetails:
        'Focuses on clean engineering abstractions—separating orchestration logic from individual model calls so prompts, tools, and verification steps can be swapped or tested independently.',
      experimentalMethodology:
        'Iterative development against real multi-step coding and automation workflows, identifying common failure modes such as ambiguous tool schemas, silent partial failures, and uncontrolled loops.',
      resultsObservations:
        'Explicit state transitions and constrained tool contracts consistently reduce debugging friction when an intermediate workflow step behaves unexpectedly.',
      limitationsLessons:
        'Balancing strict orchestration schemas with the flexibility needed for open-ended reasoning tasks remains an ongoing architectural trade-off.',
      currentStatus:
        'Open-source repository focused on agent workflow engineering.',
      references: [
        {
          label: 'GitHub Repository — LazyGreed/albert',
          url: 'https://github.com/LazyGreed/albert',
          note: 'Agent workflows and engineering practices',
        },
      ],
    },
  },
  {
    slug: 'kanade',
    index: '06',
    title: 'Kanade',
    category: 'Systems Engineering / Linux Utility',
    domains: ['systems-engineering', 'developer-tooling'],
    disciplines: ['systems-engineering', 'agents-tooling'],
    repositoryUrl: 'https://github.com/0x1d1e/kanade',
    repositoryNote: 'GitHub · 0x1d1e/kanade',
    statusLabel: 'Open-Source Utility',
    diagramType: 'kanade',
    summary:
      'A Linux desktop utility project, including system interaction and desktop integration.',
    technicalFocus: [
      'Linux Desktop Integration',
      'System Event & IPC Handling',
      'Low-Overhead Native Execution',
      'Keyboard-First Ergonomics',
    ],
    caseStudy: {
      editorialIntro:
        'Kanade is a Linux desktop utility built to explore clean system interaction, responsive desktop integration, and low-footprint local tooling.',
      problemQuestion:
        'How can a desktop utility integrate smoothly with Linux windowing, session services, and user workflows while staying lightweight and unobtrusive?',
      motivationHypothesis:
        'Many modern desktop tools ship entire browser runtimes for simple system interactions. Building closer to native Linux desktop primitives preserves responsiveness and keeps resource consumption minimal.',
      architectureDesign:
        'Kanade bridges user-facing controls with OS-level desktop interfaces—managing system queries, desktop state integration, and event listeners cleanly without background bloat.',
      implementationDetails:
        'Structured around direct Linux desktop integration mechanisms, prioritizing predictable lifecycle management, clean IPC boundaries, and minimal idle CPU usage.',
      experimentalMethodology:
        'Tested within real daily Linux desktop environments to evaluate responsiveness, focus behavior, and compatibility with standard desktop conventions.',
      resultsObservations:
        'Tighter coupling with native system interfaces simplifies startup latency and eliminates unnecessary abstraction layers between user intent and OS action.',
      limitationsLessons:
        'Fragmentation across Linux desktop environments and display servers (X11 vs. Wayland conventions) demands careful abstraction at the integration boundary.',
      currentStatus:
        'Open-source utility project maintained on GitHub.',
      references: [
        {
          label: 'GitHub Repository — 0x1d1e/kanade',
          url: 'https://github.com/0x1d1e/kanade',
          note: 'Linux desktop utility source',
        },
      ],
    },
  },
  {
    slug: 'khmer-asr',
    index: '07',
    title: 'Khmer ASR',
    category: 'Speech Recognition / Language Technology',
    domains: ['speech-recognition', 'systems-engineering'],
    disciplines: ['language-perception', 'systems-engineering'],
    repositoryUrl: 'https://github.com/0x1d1e/KhmerASR',
    repositoryNote: 'GitHub · 0x1d1e/KhmerASR',
    statusLabel: 'Ongoing Research',
    diagramType: 'khmer-asr',
    summary:
      'Research and development of Khmer-first automatic speech recognition, with attention to code-switching and efficient deployment.',
    technicalFocus: [
      'Khmer-First Acoustic Modeling',
      'Khmer–English Code-Switching',
      'Syllable & Subword Tokenization',
      'Efficient Edge Deployment',
    ],
    caseStudy: {
      editorialIntro:
        'Khmer ASR investigates automatic speech recognition designed from the ground up for Khmer speakers—acknowledging that everyday speech naturally mixes Khmer syntax with English technical and conversational vocabulary.',
      problemQuestion:
        'How can an ASR system accurately transcribe Khmer speech without collapsing on frequent mid-sentence English code-switching, while remaining compact enough for practical deployment?',
      motivationHypothesis:
        'Multilingual foundation speech models often treat Khmer as a low-resource tail language, producing brittle orthography or losing English loanwords. Centering tokenization, acoustic adaptation, and decoding around Khmer phonology with explicit bilingual coverage should yield steadier real-world behavior.',
      architectureDesign:
        'The conceptual pipeline pairs efficient acoustic feature extraction and a compact sequence encoder with a bilingual subword/syllable decoder engineered to switch smoothly between Khmer Unicode clusters and Latin words.',
      implementationDetails:
        'Exploration focuses on data curation strategies for code-switched utterances, normalization of variant Khmer spellings, and quantized inference paths suitable for constrained local hardware.',
      experimentalMethodology:
        'Evaluation separates pure Khmer read speech from conversational code-switched utterances so improvements in mixed-script handling can be observed without ambiguity.',
      resultsObservations:
        'Orthographic normalization and consistent handling of zero-width spaces and Khmer cluster boundaries are just as decisive for downstream transcript usability as raw acoustic capacity.',
      limitationsLessons:
        'Limited availability of cleanly aligned, naturally code-switched Khmer–English audio corpora remains a primary bottleneck requiring careful data engineering.',
      currentStatus:
        'Active research track exploring dataset design, tokenization, and efficient deployment.',
      references: [
        {
          label: 'GitHub Repository — 0x1d1e/KhmerASR',
          url: 'https://github.com/0x1d1e/KhmerASR',
          note: 'Repository (availability may vary between private and public)',
        },
        {
          label: 'Related Field Note: Building language technologies for underrepresented languages',
          url: '/notes/language-technologies-for-underrepresented-scripts',
          note: 'Working draft on script and speech tooling',
        },
      ],
    },
  },
  {
    slug: 'khmer-tts',
    index: '08',
    title: 'Khmer TTS',
    category: 'Speech Synthesis / Language Technology',
    domains: ['speech-synthesis'],
    disciplines: ['language-perception'],
    repositoryUrl: 'https://github.com/0x1d1e/KhmerTTS',
    repositoryNote: 'GitHub · 0x1d1e/KhmerTTS',
    statusLabel: 'Ongoing Research',
    diagramType: 'khmer-tts',
    summary:
      'Research into efficient Khmer speech synthesis, multilingual handling, and voice generation.',
    technicalFocus: [
      'Khmer Phoneme & Grapheme Mapping',
      'Multilingual Pronunciation Handling',
      'Prosody & Duration Modeling',
      'Compact Neural Vocoding',
    ],
    caseStudy: {
      editorialIntro:
        'Khmer TTS explores natural, intelligible speech synthesis for Khmer text—with special attention to mixed-language sentences where Khmer prose embeds English names, acronyms, and numerals.',
      problemQuestion:
        'How can a lightweight text-to-speech pipeline resolve Khmer grapheme-to-phoneme ambiguities and seamlessly pronounce embedded foreign tokens without jarring voice shifts?',
      motivationHypothesis:
        'Because Khmer script lacks explicit word spacing and carries register distinctions across consonant series, text normalization and pronunciation front-ends carry significant weight. Pairing a disciplined linguistic front-end with an efficient acoustic/vocoder backbone enables clear speech at low compute cost.',
      architectureDesign:
        'The synthesis flow consists of text normalization and word segmentation, bilingual grapheme-to-phoneme alignment, duration and prosody prediction, and lightweight waveform generation.',
      implementationDetails:
        'Research examines how unified phoneme inventories or shared latent representations allow a single voice model to articulate both Khmer syllables and embedded English terms smoothly.',
      experimentalMethodology:
        'Diagnostic listening checks focus on word-boundary phrasing, vowel length fidelity, numeral expansion, and naturalness during language switches.',
      resultsObservations:
        'Errors in early word segmentation propagate directly into unnatural pauses and mispronounced consonant clusters, underscoring the importance of the text front-end.',
      limitationsLessons:
        'Expressive prosody across diverse registers and domain-specific vocabulary requires broader phonetic coverage and refined duration modeling.',
      currentStatus:
        'Active research track in text normalization, bilingual prosody, and efficient synthesis.',
      references: [
        {
          label: 'GitHub Repository — 0x1d1e/KhmerTTS',
          url: 'https://github.com/0x1d1e/KhmerTTS',
          note: 'Repository (availability may vary between private and public)',
        },
        {
          label: 'Related Field Note: Building language technologies for underrepresented languages',
          url: '/notes/language-technologies-for-underrepresented-scripts',
          note: 'Working draft on script and speech tooling',
        },
      ],
    },
  },
];
