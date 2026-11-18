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
    repositoryNote: 'GitHub: LazyGreed/fintech-ocr (Apache-2.0)',
    statusLabel: 'Open-Source Toolkit',
    diagramType: 'fintech-ocr',
    summary:
      'End-to-end Python 3.12 (uv) OCR and document-structure toolkit for mixed Khmer and English documents across six CTC backbones, ONNX export, layout analysis, and optional Rust acceleration.',
    technicalFocus: [
      'Six CTC Backbones (v1-v6)',
      'Packaged ONNX DB Detector',
      'RT-DETR, PicoDet & SLANet Structure',
      'Clean Architecture & PyO3 Acceleration',
    ],
    caseStudy: {
      editorialIntro:
        'FinTech OCR (Apache-2.0, installed from checkout via uv) is an OCR and document-structure toolkit for mixed Khmer and English documents, not a financial application. It covers corpus generation through ocr-foundry, CTC sequence training, ONNX inference, and full-page structure output.',
      problemQuestion:
        'Why do general-purpose OCR pipelines lose stacked Khmer consonants and multi-column reading order on mixed Khmer-English pages, and how can six recognizer architectures, ONNX export, and layout models share one maintainable runtime boundary?',
      motivationHypothesis:
        'Khmer orthography stacks subscript consonants and upper/lower vowel signs around zero-space words, interleaved with Latin tokens of different baseline height. Enforcing Clean Architecture boundaries across domain models, application use cases, and inference adapters allows detector, recognizer, table, and orientation models to share one gateway without coupling training code to deployment.',
      architectureDesign:
        'A lazy fintech-ocr CLI (ADR 0001) coordinates data preparation, recognition training, evaluation, ONNX export, inference, and structure subcommands. Module boundaries are AST-enforced (ADR 0004 via tests/test_import_boundaries.py and ruff TID251). All recognition calls route through fintech_ocr/code/inference/inference_common.py (ADR 0003), dispatching .safetensors PyTorch checkpoints to core.OCR and exported bundles to OnnxOCR alongside a packaged DB detector (detector.onnx).',
      implementationDetails:
        'Recognition (fintech_ocr/code/recognition/) exposes six CTC backbones under one train/eval/infer/export interface: v1 (grayscale CNN+Transformer), v2 (RGB SVTRv2), v3 (RGB SVTRv2LNConvTwo33), v4 (PPLCNetV3 with optional USE_DECODER attention), v5 (PPLCNetV4 + LightSVTR / PP-OCRv6 port in tiny/small/medium variants), and v6 (compact grayscale 96px-window Conv-SE CTC CPU recognizer). Models train at 320px width (/8 CTC stride) with MultiScaleBatchSampler; v1, v2, v3, and v5 share the training-only joint CTC + NRTR loss (zero inference cost), v4 supports optional USE_DECODER attention, and v6 trains CTC-only. Structure (fintech_ocr/structure/) combines RT-DETR (PP-DocLayout_plus-L, L, V2, V3) and PicoDet (PP-DocLayout-S, M) detectors across 20-25 categories, SLANet/SLANet_plus and SLANeXt_wired/wireless HTML table models routed by PP-LCNet_x1_0_table_cls, PP-LCNet page (0/90/180/270) and textline (0/180) orientation, and pointer-head or XY-cut reading order emitting Markdown, HTML, and typed JSON AST (--pdf reads PDF text layers). Optional PyO3 bindings live in rusts/ (fintech_ocr_rs).',
      experimentalMethodology:
        'Synthetic datasets are generated via ocr-foundry and validated with verify-generator and compare-dataset before training. Verification runs ruff check, ty check, pytest (including Clean Architecture boundary checks), cargo test -p fintech_ocr_rs, and packaged wheel smoke checks.',
      resultsObservations:
        'Keeping --model-version as a train-time flag while storing architecture and normalization metadata in checkpoint sidecars eliminates flag drift across eval, infer, and export. Separating orientation, DB line detection, CTC decoding (greedy, beam, or decoder), and XY-cut/pointer reading order prevents layout errors from being disguised as character errors.',
      limitationsLessons:
        'FinTech OCR is installed from a source checkout rather than PyPI, and page structure inference requires pulling and exporting layout weights explicitly because no layout checkpoint ships inside the repository.',
      currentStatus:
        'Maintained at v2.2.0 on GitHub (LazyGreed/fintech-ocr) with uv extras for inference, training, evaluation, ONNX export, PDF reading, layout/table structure, Gradio UI, and Rust acceleration.',
      references: [
        {
          label: 'GitHub Repository: LazyGreed/fintech-ocr',
          url: 'https://github.com/LazyGreed/fintech-ocr',
          note: 'Apache-2.0 toolkit, ADRs, recognition v1-v6, and structure modules',
        },
        {
          label: 'Related Field Note: Designing efficient Khmer OCR architectures',
          url: '/notes/designing-efficient-khmer-ocr-architectures',
          note: 'Working draft on script geometry and CPU inference',
        },
      ],
      codeExcerpt: {
        caption: 'Verbatim runtime protocols and loader signature from fintech_ocr/code/inference/inference_common.py (ADR 0003).',
        language: 'python',
        code: `@runtime_checkable
class LineImageRuntime(Protocol):
    def recognize_line_image(
        self,
        image: Image.Image,
        decode_method: str | None = None,
        beam_width: int | None = None,
        beam_topk: int | None = None,
        tile_width: int | None = None,
    ) -> tuple[str, float]: ...

# ...

@runtime_checkable
class DocumentRuntime(Protocol):
    def recognize_document_image(
        self,
        image: Image.Image,
        *,
        detector,
        decode_method: str | None = None,
        beam_width: int | None = None,
        beam_topk: int | None = None,
        rec_max_width: int | None = None,
    ) -> DocumentRecognitionResult: ...

# ...

def load_runtime(
    model_spec: RecognitionModelSpec,
    *,
    device: str,
    decode_method: str,
    beam_width: int,
    beam_topk: int,
    model_version: int | None = None,
    input_channels: int | None = None,
    precision: str | None = None,
):
    # ...`,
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
    repositoryNote: 'GitHub: 0x1d1e/ocr-foundry (MIT)',
    statusLabel: 'PyPI Package (v0.2.1)',
    diagramType: 'ocr-foundry',
    summary:
      'Published MIT-licensed synthetic OCR dataset generator and offline benchmark harness (pip install ocr-foundry, v0.2.1) supporting Khmer/English per-span rendering, Pillow RAQM shaping, 28 augmentations, page composition, and stdlib-only evaluation.',
    technicalFocus: [
      'Per-Span Khmer & RAQM Shaping',
      '28 Augmentations & Rust Core',
      'JSONL Provenance & Ink Guard',
      'Offline Benchmark (real_doc_v1)',
    ],
    caseStudy: {
      editorialIntro:
        'OCR Foundry (v0.2.1 on PyPI, Python 3.12-3.14) evolved from khocr-gen==0.1.13 (with khocr-gen==0.2.0 left as a deprecated redirect). It installs both the ocr-foundry and khocr-gen CLIs over the khocr_gen package and pairs deterministic synthetic rendering with an offline benchmark evaluator.',
      problemQuestion:
        'How can OCR training data generation preserve stacked Khmer coeng clusters, reproducible degradation across scripts, strict font/corpus provenance, and clean separation between data synthesis and external model evaluation?',
      motivationHypothesis:
        'Treating synthetic generation, script-calibrated augmentations, page layout composition, and transcript scoring as a standalone versioned package prevents label normalization drift and lets recognizers be benchmarked fairly against locked real baselines.',
      architectureDesign:
        'src/khocr_gen/ separates corpus/manifest ingestion, Khmer normalization (khmernormalizer plus NFC logical labels without visual reordering), line and multi-column/RTL page composition (ocr-foundry layout), 28 augmentation operators with optional Rust acceleration (khocr-gen-core in rust/), LMDB or raw image writers, and a stdlib-only evaluator (evaluation.py and benchmark subcommands).',
      implementationDetails:
        'Line generation supports mixed Khmer/English per-span font selection plus opt-in Pillow RAQM whole-line multilingual shaping with --cluster-font-fallback to align multi-run baselines without breaking combining marks. Calibrated recipes apply a 12px glyph-ink height guard, ISO 15924 script intensity factors (Khmr: 0.75, Latn: 0.90), deterministic --seed N multiprocess Python rendering (bypassing native Rust methods when seeded), and JSONL provenance sidecars (provenance.jsonl and metadata.jsonl recording font_sha256, source_sha256, runtime_version, and original_text). Page composition emits affine, perspective, and elastic warps plus paginated table/cell geometry and RAQM vertical text.',
      experimentalMethodology:
        'The offline evaluate and benchmark (freeze, verify, compare) commands score ID-matched external transcripts without loading any recognizer. The locked real_doc_v1 suite contains 103 lines across 6 documents with a Tesseract 5.5.4 baseline (tracked crop files store placeholder bytes so users supply rights-reviewed scans). A separate Model Version 6 continuation study scored 757 fixed real crops.',
      resultsObservations:
        'Measuring ink masks instead of outer line bounding boxes prevents tall stacked glyphs from clipping during vertical bucketing. Tracking font_sha256 and source_sha256 per sample makes dataset diffs and label audits traceable back to exact inputs.',
      limitationsLessons:
        'Seeded reproducibility requires matching fonts and software versions in addition to --seed N, and real-document evaluation still depends on users providing rights-cleared image scans for the placeholder paths in real_doc_v1.',
      currentStatus:
        'Published as ocr-foundry 0.2.1 on PyPI (MIT license) and consumed directly by fintech-ocr for synthetic dataset generation.',
      references: [
        {
          label: 'PyPI Package: ocr-foundry (v0.2.1)',
          url: 'https://pypi.org/project/ocr-foundry/',
          note: 'pip install ocr-foundry (Python 3.12-3.14)',
        },
        {
          label: 'GitHub Repository: 0x1d1e/ocr-foundry',
          url: 'https://github.com/0x1d1e/ocr-foundry',
          note: 'Source code, Rust extension, and real_doc_v1 benchmark suite',
        },
        {
          label: 'Related Field Note: Designing efficient Khmer OCR architectures',
          url: '/notes/designing-efficient-khmer-ocr-architectures',
          note: 'Working draft on script geometry and normalization',
        },
      ],
      codeExcerpt: {
        caption: 'Strict UTF-8 / JSON transcript validation in src/khocr_gen/evaluation.py (stdlib-only evaluator).',
        language: 'python',
        code: `@dataclass(frozen=True)
class _Sample:
    text: str
    language: str

def _string(value: object, field: str, context: str, *, nonempty: bool = False) -> str:
    if not isinstance(value, str) or (nonempty and not value.strip()):
        qualifier = "nonempty " if nonempty else ""
        raise ValueError(f"{context}: {field} must be a {qualifier}string")
    try:
        value.encode("utf-8")
    except UnicodeEncodeError as exc:
        raise ValueError(f"{context}: {field} contains an unpaired Unicode surrogate") from exc
    return value

def _invalid_constant(value: str) -> None:
    raise ValueError(f"invalid JSON constant {value}")`,
      },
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
    repositoryNote: 'GitHub: 0x1d1e/murmur (MIT)',
    statusLabel: 'Empirical Study & Pi Extension',
    diagramType: 'murmur',
    summary:
      'Pi extension (murmur_handoff) and Node (--experimental-strip-types) harness testing whether a 2,048 UTF-8 byte debugger-to-fixer handoff improves JavaScript bug repair over a source-only fixer.',
    technicalFocus: [
      '2,048-Byte Fail-Closed Channel',
      'Canary & Verbatim Line Redaction',
      'Bubblewrap & Stdin Pi Isolation',
      'Pre-Registered Null-Result Studies',
    ],
    caseStudy: {
      editorialIntro:
        'Murmur (MIT) investigates whether separating fault diagnosis from code repair across a strict 2,048 UTF-8 byte channel improves repair quality or reduces token overhead compared to giving the fixer only the buggy source file.',
      problemQuestion:
        'Does handing a fixer a compact 2,048-byte structured diagnosis or raw failure excerpt outperform a source-only fixer baseline on isolated single-module JavaScript bug fixes?',
      motivationHypothesis:
        'Passing raw test logs and long diagnostic traces into a repair call adds noise and risks anchoring edits on spurious context. Testing schema, direct English prose, blank-content shape controls, and zero-LLM raw excerpts under identical byte budgets isolates whether diagnosis content itself drives repair outcomes.',
      architectureDesign:
        'src/channel.ts implements the 2,048-byte fail-closed boundary across five JSON keys (failure_class, locus, evidence, uncertainty, constraints), direct english prose, and zero-LLM raw-excerpt mode. src/child.ts invokes Pi over stdin inside fresh temporary directories with tools, MCP, extensions, and skills disabled. src/experiment.ts executes candidate ES modules inside unshared, networkless bubblewrap (bwrap) sandboxes and records SHA-256 study manifests.',
      implementationDetails:
        'All handoff payloads strip the canary token (MURMUR_CANARY_9f3a) and any line of 24 or more characters copied verbatim from observation logs, rejecting empty or over-budget payloads instead of silently truncating them. Experiments cover 6 documented upstream JS bug fixes (qs-surrogates, minimist-alias, range-suffix, url-reserved, qs-overflow, merge-shape), 18 extended fixtures, and 6 synthetic 32-64 KB noisy CI trace tasks.',
      experimentalMethodology:
        'Pre-registered repeated-block protocols compare source-only, schema, english, blank (all five schema keys populated with "N/A"), constrained json_schema, and raw-excerpt arms on held-out test cases withheld from both models.',
      resultsObservations:
        'The repair-quality study closed on 2026-11-17 as a null result: on retry-policy-20261117 (12 blocks, Nvidia Nemotron V3.5 Super VL on magpie/group/a), source resolved 10/12 blocks (110/112 cases), schema 9/12 (98/112), and blank 10/12 (108/112). The conditional hard-stratum check was also null (8/12 vs 7/12). On prompt-accounting-20261118 (12 blocks), strict first attempts scored minimal 9/12, schema 7/12, extended 7/12, and constrained 4/12 (5/12 after retries), where provider json_schema eliminated invalid-schema rejections (0/12) while leaving 1/12 over-budget at 2,668 B. Stage 1 raw-excerpt screening (raw-bridge-c-20261120, 2026-11-18) was also null on clean fixtures: source 10/12 (88/104) vs raw-excerpt 9/12 (81/104) with +21.81% total tokens.',
      limitationsLessons:
        'Null findings across clean single-module fixtures show that the shape of a structured prompt offers no advantage over reading clean failing code directly, and provider json_schema enforcement alone does not guard UTF-8 byte budgets.',
      currentStatus:
        'Repair-quality hypothesis closed null on 2026-11-17; Stage 1 clean-fixture screening closed null on 2026-11-18, leaving Stage 2 (32-64 KB noisy CI trace tasks) open.',
      references: [
        {
          label: 'GitHub Repository: 0x1d1e/murmur',
          url: 'https://github.com/0x1d1e/murmur',
          note: 'Pi extension, bwrap experiment harness, and docs/studies.md',
        },
        {
          label: 'Related Field Note: Investigating bounded communication between AI agents',
          url: '/notes/investigating-bounded-communication-between-ai-agents',
          note: 'Working draft on structured handoffs',
        },
      ],
      codeExcerpt: {
        caption: 'Verbatim schema keys, 2,048-byte limit, and fail-closed render() guard in src/channel.ts.',
        language: 'typescript',
        code: `export const DIAGNOSIS_KEYS = [
  "failure_class",
  "locus",
  "evidence",
  "uncertainty",
  "constraints",
] as const;

// ...

export const CHANNEL_BYTES = 2048;

export const CANARY = "MURMUR_CANARY_9f3a";

// ...

export function render(
  raw: string,
  mode: Mode,
  observation: string,
  budget = CHANNEL_BYTES,
  redactOptions: RedactOptions = {},
): { text: string; redactionCount: number; bytes: number } {
  if (!Number.isFinite(budget) || !raw.trim() || !(Buffer.byteLength(raw, "utf8") <= budget)) {
    throw new Error("channel rejected: empty or over byte budget");
  }
  let text: string;
  let redactionCount = 0;
  if (mode === "schema") {
    const diagnosis = parseDiagnosis(raw);
    for (const key of DIAGNOSIS_KEYS) {
      const redacted = redact(diagnosis[key], observation, redactOptions);
      diagnosis[key] = redacted.text;
      redactionCount += redacted.redactionCount;
    }
    text = JSON.stringify(diagnosis);
  } else {
    if (/^\\s*(?:[\\[{]|\`\`\`)/.test(raw)) throw new Error("channel rejected: expected direct English prose");
    const redacted = redact(raw, observation, redactOptions);
    text = redacted.text;
    redactionCount = redacted.redactionCount;
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (!Number.isFinite(budget) || !text.trim() || !(bytes <= budget)) {
    throw new Error("channel rejected: empty or over byte budget");
  }
  return { text, redactionCount, bytes };
}`,
      },
    },
  },
  {
    slug: 'pmm',
    index: '04',
    title: 'PMM (Remli-KM)',
    category: 'Machine Learning / Memory Research',
    domains: ['predictive-memory'],
    disciplines: ['memory-learning'],
    featuredRank: 3,
    repositoryUrl: 'https://github.com/0x1d1e/pmm',
    repositoryNote: 'GitHub: 0x1d1e/pmm (MIT / Remli-KM)',
    statusLabel: 'Active Research (Remli-KM)',
    diagramType: 'pmm',
    summary:
      'Remli-KM PyTorch BF16 research codebase testing whether a selective SSM plus bounded explicit episodic memory uses persistent-state bytes better than a larger recurrent state on Khmer Wikipedia.',
    technicalFocus: [
      'Khmer Wikipedia BPB & Strata',
      'Selective SSM (d=320, N=16)',
      '128x64-d FP32 Episodic Ring',
      'Byte-Matched Gates H1-H9 & G0',
    ],
    caseStudy: {
      editorialIntro:
        'PMM (Remli-KM, MIT code license, Python + PyTorch CLI python -m remli) asks whether pairing a compact recurrent backbone with bounded episodic slots outperforms spending the same persistent-state byte budget on a wider recurrent state.',
      problemQuestion:
        'Can a 3M-parameter selective SSM equipped with explicit episodic memory beat an equal-byte memory-free SSM on tokens whose 16-character n-gram matches appear more than 512 characters earlier in Khmer Wikipedia?',
      motivationHypothesis:
        'A recurrent GRU cannot hold 64 KiB of hidden state inside a 3M-parameter budget without exploding weights. Switching the carrier to a 4-layer diagonal selective SSM creates a state-matched control so episodic memory can be judged strictly per persistent-state byte rather than on parameter mismatch.',
      architectureDesign:
        'remli/model/ houses gru, gru-wide (--hidden-dim 768), RoPE transformer, 4-layer diagonal Mamba-1-style ssm (d_model=320, N=16, conv 4, 2,837,760 params, 194,560 B/lane FP32 state), and ssm-memory (SSMMemoryModel, 2,926,464 params). Under E1 (260,232 B/lane), positions read committed slots before writing one mean-pooled key/value into a 128 x 64-d FP32 ring per completed 128-character document-absolute stride; E2 adds TokenSlots for position-aligned mixture copying (392,328 B/lane).',
      implementationDetails:
        'Data preparation runs a single NFC pass before an 80/10/10 document-level split (Random(42)) and local 5-shingle MinHash LSH + 0.85 Jaccard near-deduplication. U+200B is stripped into zwsp_offsets.jsonl (--zwsp aux) while bits-per-byte denominators stay locked to UTF-8 bytes of stripped NFC text across codepoint, khmercut, and byte codecs. Evaluation freezes beyond-window strata at 16-char n-gram repeats (> 512 chars prior) under pre-registered 3/3-seed rules (seeds 42, 43, 44).',
      experimentalMethodology:
        'Gates G0 and H1-H9 in docs/THRESHOLDS.md govern every comparison at equal ~84.8 MB training budgets: G0 checks match-model headroom (>= 0.05 bpb); H1-H6 scored GRU memory, novel-token loss, write gates, and slow keys; H7 tested S1-w SSM non-inferiority vs G1-w windowed GRU; H8 tests M2-f (260,232 B/lane) against byte-matched S2-f (N=23, 266,240 B/lane).',
      resultsObservations:
        'G0 measured 0.5316 bpb mean exact-match headroom on val beyond-512. In Rung 4, GRU memory beat windowed gru on beyond-512 (0.9611 vs 1.0506 bpb; H1 and H2 passed 3/3 seeds) but trailed unwindowed gru-wide (0.8865 bpb at 9,216 B state; H4 not met). H3 (write gate vs recency/random) and H6 (slow vs fixed keys) failed the >= 0.02 bpb threshold and were cut. H7 passed 3/3 seeds on 2026-11-18 at 84,841,008 bytes: S1-w scored 0.8693 overall test bpb vs G1-w 1.1178 (beyond-512: 0.8367 vs 1.0887). On P2 frozen-backbone probes, E2 copy lambda drifted toward zero (0.0100 -> 0.0061, -0.00426 bpb mean vs E1 -0.00132), so E1 was adopted for H8.',
      limitationsLessons:
        'Failed gates remain recorded rather than promoted. While E1 outperformed E2 in frozen-backbone probes, neither adapter beat the memory-free frozen SSM backbone alone, leaving open whether end-to-end M2-f training under H8 exploits the 0.5316 bpb exact-match headroom.',
      currentStatus:
        'H1, H2, H3, H4, H6, and H7 are scored; H8 (M2-f vs S2-f N=23 across 6 cards under checkpoints/h8/) has been running since 2026-11-18.',
      references: [
        {
          label: 'GitHub Repository: 0x1d1e/pmm (Remli-KM)',
          url: 'https://github.com/0x1d1e/pmm',
          note: 'DECISIONS.md, THRESHOLDS.md, PMM_V3.md, and TODO.md experiment ladder',
        },
        {
          label: 'Related Field Note: Experiments in predictive memory',
          url: '/notes/experiments-in-predictive-memory',
          note: 'Working draft on recurrent state dynamics',
        },
      ],
      codeExcerpt: {
        caption: 'Verbatim FP32 episodic slot attention read from remli/model/ssm_memory.py.',
        language: 'python',
        code: `def _read_with_attention(
    query: Tensor, memory: MemorySlots, mem_dim: int
) -> tuple[Tensor, Tensor]:
    # ...
    scores = torch.matmul(query.float(), memory.keys.float().transpose(1, 2))
    scores = scores / math.sqrt(mem_dim)
    scores = scores.masked_fill(~memory.occupied[:, None, :], float("-inf"))
    attn = torch.softmax(scores, dim=-1)
    attn = torch.nan_to_num(attn, nan=0.0)
    none = ~memory.occupied.any(dim=-1)
    attn = attn.masked_fill(none[:, None, None], 0.0)
    return torch.matmul(attn, memory.values.float()), attn`,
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
    repositoryNote: 'GitHub: LazyGreed/albert',
    statusLabel: 'Open-Source Crew System',
    diagramType: 'albert',
    summary:
      'Multi-agent engineering crew ("One voice. Four workers. Your repository.") installed into Pi 1.1.0+ and Claude Code native subagents via ./install.sh without daemons, databases, or tmux.',
    technicalFocus: [
      'Coordinator + Four Native Workers',
      'Prerequisite-Aware Blocker Triage',
      'Two-Round Recovery & Review Cap',
      'Pi & Claude Code Installer',
    ],
    caseStudy: {
      editorialIntro:
        'Albert coordinates coding, investigation, review, and smoke checks across native harness subagents in Pi (1.1.0+ with @tintinweb/pi-subagents) and Claude Code. It operates as managed instruction files and agent profiles with zero background daemon, dashboard, database, or tmux session.',
      problemQuestion:
        'How can multi-agent coding crews enforce read/write separation, honest check reporting, and bounded retry loops inside existing AI coding harnesses without building a custom orchestrator?',
      motivationHypothesis:
        'Most agent handoff failures come from mixing coordination, code edits, and unverified status claims inside one context or running unbounded retry loops. Separating a non-coding coordinator from four single-purpose native subagents keeps human communication concise and preserves independent review.',
      architectureDesign:
        'AGENTS.md, agents/*.md, and skills/ define five strict roles: Albert (coordinator: scopes observable acceptance, verifies concrete prerequisites, runs routine Git commands, never edits project code), Nora (read-only investigation for knowledge gaps), Felix (single writer per shared checkout plus focused checks), Vera (independent read-only review of consequential diffs), and Iris (user-facing smoke and E2E acceptance). Workers never re-delegate.',
      implementationDetails:
        'install.sh writes harness-native agent frontmatter and managed AGENTS.md/CLAUDE.md blocks for Pi or Claude Code globally or per project, backing up changed files and leaving model/provider settings untouched. Optional flags enable web search/fetch for Nora, Felix, and Vera (--with-web) or Pi Jev integration (--with-jev). Coordinator rules enforce prerequisite classification (knowledge, environment, specification, implementation, capability), a two-round automatic recovery/re-review cap, and explicit NOT RUN labeling for unexecuted checks.',
      experimentalMethodology:
        'Installer behavior and interactive TUI previews are checked by bash tests/install-e2e.sh and python3 tests/tui-e2e.py.',
      resultsObservations:
        'Treating passing tests, independent review, and live E2E acceptance as distinct signals prevents a clean diff review from masquerading as runtime proof. Separating Nora from Felix stops blind code retries when a prerequisite fact or contract is missing.',
      limitationsLessons:
        'Albert relies on harness subagent dispatch and enforces workflow discipline through prompt contracts and installer tests rather than a standalone supervisor process; harnesses without native subagents are not supported by install.sh.',
      currentStatus:
        'Maintained on GitHub (LazyGreed/albert) with TUI and CLI installation for Pi 1.1.0+ and Claude Code.',
      references: [
        {
          label: 'GitHub Repository: LazyGreed/albert',
          url: 'https://github.com/LazyGreed/albert',
          note: 'AGENTS.md, agents/, skills/, docs/workflow.md, and install.sh',
        },
      ],
      codeExcerpt: {
        caption: 'Installation targets and role boundaries from README.md and install.sh.',
        language: 'bash',
        code: `# Interactive TUI or scripted native profile installation (Pi 1.1.0+ / Claude Code)
./install.sh --harness pi,claude --scope global
./install.sh --harness claude --scope project --target /path/to/repo --with-web
./install.sh --harness pi --scope global --with-jev --dry-run

# Crew boundaries (workers never re-delegate):
# Albert : coordinator; scopes acceptance & routine Git; never edits project code
# Nora   : read-only investigation for missing prerequisites or unknowns
# Felix  : single writer per checkout; implements bounded changes & focused checks
# Vera   : read-only independent review of consequential diffs
# Iris   : read-only user-facing smoke & E2E acceptance; never invents passes`,
      },
    },
  },
  {
    slug: 'kanade',
    index: '06',
    title: 'Kanade',
    category: 'Systems Engineering / Wayland Shell',
    domains: ['systems-engineering', 'developer-tooling'],
    disciplines: ['systems-engineering', 'agents-tooling'],
    repositoryUrl: 'https://github.com/0x1d1e/kanade',
    repositoryNote: 'GitHub: 0x1d1e/kanade (Apache-2.0)',
    statusLabel: 'Pre-1.0 Wayland Shell',
    diagramType: 'kanade',
    summary:
      'Island-first Wayland desktop shell for niri and Umbriel in Rust (Edition 2024), built on a custom Wayland layer-shell and Vulkan/WGSL GPU runtime that draws only on damage.',
    technicalFocus: [
      'Rust Edition 2024 Workspace',
      'Wayland Layer-Shell & Vulkan/WGSL',
      'Morphing Island & 20 Surfaces',
      'Dock, Banners, PAM Lock & IPC CLI',
    ],
    caseStudy: {
      editorialIntro:
        'Kanade (Apache-2.0) is an active pre-1.0 personal desktop shell for niri and Umbriel built in Rust. Instead of a permanent status bar, each monitor hosts one top-center Island alongside an autohiding Dock, D-Bus notification Banners, OSD feedback, optional Desk faces, and a PAM lock screen.',
      problemQuestion:
        'Can one cohesive Wayland shell replace a static bar, notification daemon, dock, app launcher, and lock screen using a morphing single-pill Island while keeping idle rendering down to 1 frame per minute?',
      motivationHypothesis:
        'Most desktop bars reserve permanent screen real estate for static widgets and duplicate toolkit runtimes across separate daemons. Rendering Activities, Surfaces, Banners, and Lock over one damage-driven Vulkan runtime inside a unified Rust workspace keeps idle cost low and transitions coherent.',
      architectureDesign:
        'The Cargo Edition 2024 workspace splits kanade (shell surfaces, services, IPC, compositor clients, plus root shaders src/blob.wgsl, src/pane.wgsl, and src/shadow.wgsl), crates/runtime (Wayland layer-shell, input, Vulkan GPU renderer with crates/runtime/src/graphics/ shaders continuous.wgsl, passes.wgsl, quads.wgsl, and shader.wgsl), crates/lock (dedicated-connection PAM locker), and crates/install. Each Island transitions across Rest (clock and battery, 1 frame/min), Compact, Split, Peek, Expanded (20 interactive Surface variants), Satellites, and PipeWire Privacy cluster dots (mic, camera, screencast).',
      implementationDetails:
        'The 20 Surface variants (src/surfaces/) cover Media (MPRIS + LRCLIB/LRC lyrics), Notifications, Controls (Wi-Fi, Bluetooth, per-app audio, power profiles, night light, charge limits), Launcher (apps, windows, calculator, conversions, : Emoji, > Clipboard, @ Wallpapers), Emoji (searchable grid), Clipboard (omitting password-manager selections), Calendar (iCal + Google Calendar PKCE OAuth), Weather (Open-Meteo), Timer/Pomodoro, Capture (screenshots + PipeWire/GStreamer VA-API/NVENC recording), Wallpapers (awww + Matugen + GTK/Qt/kitty/niri/Firefox theme sync), Keys (KDL binds), Session, Tray (SNI), read-only Files, Window, Strip, ScreenTime, Welcome, and polkit Auth. The Dock merges in crown, keystone, or fold modes; kanade sddm generates matching SDDM themes; kanade <verb|activity|ui|doctor> exposes IPC scripting and environment checks.',
      experimentalMethodology:
        'Developed and run directly on Arch Linux Wayland sessions over niri and Umbriel IPC sockets, verified with cargo tests (including syn AST checks and socket-pair service tests) and kanade doctor GPU/bus/layer-rule diagnostics.',
      resultsObservations:
        'Strict damage-driven Vulkan rendering keeps idle Island redraws to once per minute at Rest while supporting smooth transitions across Compact, Split, Peek, and Expanded Surfaces. Separating crates/lock onto its own Wayland connection ensures locking operates independently when niri requests it.',
      limitationsLessons:
        'Active pre-1.0 software for Arch Linux + niri/Umbriel only: Hyprland and Sway are unsupported, Kanade must run as the sole session notification daemon, and CLI flags, config keys, and behavior remain subject to breaking changes before 1.0.',
      currentStatus:
        'Active pre-1.0 development on GitHub (0x1d1e/kanade, Apache-2.0) targeting Arch Linux sessions running niri or Umbriel.',
      references: [
        {
          label: 'GitHub Repository: 0x1d1e/kanade',
          url: 'https://github.com/0x1d1e/kanade',
          note: 'Rust Edition 2024 workspace, ADRs, and docs/wiki',
        },
      ],
      codeExcerpt: {
        caption: 'Verbatim interactive Surface variants from src/island/presentation.rs.',
        language: 'rust',
        code: `#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Surface {
    Media,
    Notifications,
    Controls,
    Launcher,
    Tray,
    Clipboard,
    Calendar,
    Weather,
    Session,
    Wallpapers,
    Keys,
    Timer,
    Capture,
    Window,
    Welcome,
    Strip,
    Emoji,
    ScreenTime,
    Files,
    Auth,
}`,
      },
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
