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
    'This section is structured as an editable chronological record. Specific institutional affiliations, dates, and formal credentials can be updated in src/data/about.ts.',
  experience: [
    {
      period: 'Current',
      title: 'Independent AI Research & Systems Engineering',
      context: 'Open-source & exploratory R&D',
      summary:
        'Developing research prototypes across Khmer language technology (FinTech OCR, Khmer ASR, Khmer TTS), compact inter-agent debugging protocols (Murmur, Albert), predictive memory models (PMM), and Linux utilities (Kanade).',
    },
    {
      period: 'Editable Entry',
      title: 'Education & Academic Background',
      context: 'Configure in src/data/about.ts',
      summary:
        'Add degree details, thesis topics, or relevant coursework here without modifying page layout components.',
      isEditablePlaceholder: true,
    },
    {
      period: 'Editable Entry',
      title: 'Prior Engineering Roles & Collaborations',
      context: 'Configure in src/data/about.ts',
      summary:
        'Add past engineering teams, research labs, or notable shipped systems here when ready to publish.',
      isEditablePlaceholder: true,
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
