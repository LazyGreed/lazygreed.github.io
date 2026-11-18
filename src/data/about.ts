import { AboutData } from '../types/portfolio';

export const aboutData: AboutData = {
  headline: 'Curiosity as an engineering discipline.',
  intro:
    'I work as an independent software engineer and AI researcher, building small, inspectable systems to test hypotheses about language, memory, and machine agency. Most of my work begins with a concrete friction—a script that standard pipelines misread, an agent loop that wastes context, or a recurrent state whose behavior is easier to understand once implemented from scratch.',
  previewCopy:
    'I am an independent software engineer and AI researcher focused on efficient machine learning, language technologies for underrepresented scripts, agent architectures, and open-source systems software. I build small working prototypes to investigate difficult questions directly.',
  explorationAreas: [
    {
      title: 'Machine Learning & Predictive Memory',
      description:
        'Investigating recurrent architectures, state persistence, and how compact models retain useful structure across sequential observations without unbounded context windows.',
    },
    {
      title: 'Computer Vision & Document Understanding',
      description:
        'Designing lightweight recognition pipelines for complex multi-script layouts—particularly Khmer and English—where stacked diacritics and reading order break naive bounding-box assumptions.',
    },
    {
      title: 'Speech & Language Processing',
      description:
        'Building Khmer-first speech recognition and synthesis prototypes with practical attention to natural code-switching and constrained-compute deployment.',
    },
    {
      title: 'Agent Systems & Orchestration',
      description:
        'Studying how isolated software agents communicate through narrow, structured contracts rather than verbose prose, turning debugging and workflow orchestration into inspectable state transitions.',
    },
    {
      title: 'Efficient Architectures & Systems Engineering',
      description:
        'Treating CPU budgets, memory footprints, and Linux desktop integration as first-class design constraints rather than afterthoughts.',
    },
    {
      title: 'Open-Source Engineering',
      description:
        'Publishing experimental toolkits and notes in the open so hypotheses can be read, challenged, and rebuilt by others.',
    },
  ],
  backgroundIntro:
    'Chronological record of engineering roles, independent research, and academic training.',
  experience: [
    {
      period: 'Jan 2026 - Present',
      title: 'Full-Stack Machine Learning Engineer',
      context: 'Fintech Center of FSA',
      summary:
        'Developing full-stack AI portal and Khmer/English OCR workflows spanning synthetic data, PyTorch training, layout and table reconstruction, role-based access, and document review. Built across FinTech OCR (PyTorch, ONNX Runtime, optional Rust/PyO3), KhmerOCR API (FastAPI, ARQ, Redis/Valkey, PostgreSQL with separate general and GPU workers and page-based quotas), KhmerOCR Portal (Vue 3, TypeScript, Zod review and browser-generated exports), and AI Portal (Laravel, Inertia.js, Vue 3 admin panel integrated with FSA SSO).',
    },
    {
      period: 'Ongoing',
      title: 'Independent AI Research & Open-Source Engineering',
      context: 'Open-Source & Exploratory R&D',
      summary:
        'Building open-source systems and empirical studies across Khmer language tooling, recurrent memory, agent protocols, and Linux systems software. Work includes OCR Foundry / khocr-gen (multiprocess Khmer/English synthetic OCR pipeline with text-disjoint splits and Rust extensions), Khmer Decision Lab (Laya Multilingual intent classification with calibration, frozen-transfer tests, and paired group-bootstrap analysis), Kinetix (Rust LLM gateway with routing/fallback controls and resource-limited WebAssembly plugins), PMM, Murmur, Albert, Kanade, and Whisper/YOLOv8 Khmer audio and scene-text annotation pipelines.',
    },
    // {
    //   period: 'May 2025 - Aug 2025',
    //   title: 'Full-Stack Developer',
    //   context: 'DirexPlay',
    //   summary:
    //     'Built RESTful APIs in Go alongside web interfaces with Bootstrap 5 and JavaScript, designed PostgreSQL schemas, SQL queries, and indexes, and implemented JWT authentication.',
    // },
    {
      period: '2023 - 2026',
      title: 'Bachelor of Computer Science',
      context: 'Cambodia Academy of Digital Technology',
      summary: 'Specializing in Data Science.',
    },
  ],
  practiceGroups: [
    {
      label: 'Languages & Runtimes',
      items: ['Python', 'TypeScript', 'Rust / Systems C++', 'POSIX Shell'],
    },
    {
      label: 'Machine Learning & Signals',
      items: [
        'PyTorch & ONNX Runtime',
        'Sequence & Recurrent Modeling',
        'Optical Character Recognition',
        'Speech Acoustic & Prosody Pipelines',
      ],
    },
    {
      label: 'Systems & Tooling',
      items: [
        'Linux Desktop & IPC',
        'Agent Workflow Orchestration',
        'CPU-First Inference Optimization',
        'Interactive Technical Visualization',
      ],
    },
  ],
};
