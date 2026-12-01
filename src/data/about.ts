import type { AboutData } from '../types/portfolio';

export const aboutData: AboutData = {
  "headline": "Building AI that earns its place in the real world.",
  "intro": "I am a machine learning engineer working at the Fintech Center of Cambodia’s Financial Services Authority. I build systems that help computers understand Khmer documents, investigate how smaller models learn and remember, and develop AI-agent workflows that can be checked rather than simply trusted. My work connects the research question, the experiment, the model and the application that people eventually use.",
  "previewCopy": "I build practical machine-learning systems and investigate the ideas behind them. My focus is making AI useful on ordinary hardware, supporting Khmer and other underrepresented languages, and measuring what actually works.",
  "explorationAreas": [
    {
      "title": "Teaching computers to read documents",
      "description": "Turn scanned Khmer–English documents into editable text, tables and structured information, while preserving the details that make a page meaningful."
    },
    {
      "title": "Making smaller models more capable",
      "description": "Investigate whether compact models can retain information, adapt and perform verified tasks without relying on ever-larger memory or parameter budgets."
    },
    {
      "title": "Language and speech for Khmer",
      "description": "Develop research tools for recognizing and generating Khmer speech, with attention to pronunciation, mixed-language input and measured intelligibility."
    },
    {
      "title": "AI agents that can be held accountable",
      "description": "Design specialized coding-agent teams, measure the value of their communication and independently verify the software changes they produce."
    },
    {
      "title": "Efficient systems and real applications",
      "description": "Bring models into usable applications, account for latency and memory, and build native desktop and local engineering tools."
    },
    {
      "title": "Research that can be scrutinized",
      "description": "Share public tools and explain experimental evidence, strong comparisons, negative results and limitations in this notebook."
    }
  ],
  "backgroundIntro": "My engineering work, independent research and academic background.",
  "experience": [
    {
      "period": "Jan 2026 - Present",
      "title": "Machine Learning Engineer",
      "context": "Fintech Center of FSA",
      "summary": "Develop machine-learning models and applications for Khmer–English document recognition and institutional AI services. Work spans training-data generation, recognition models, model export and inference, document layout and table reconstruction, and browser-based review and correction. The goal is a complete workflow that people can use, not an isolated model demonstration."
    },
    {
      "period": "Ongoing",
      "title": "Independent AI Research & Open-Source Engineering",
      "context": "Research and public projects",
      "summary": "Investigate efficient language models, persistent memory, model adaptation and communication between AI coding agents. Build public tooling for synthetic OCR data, agent orchestration, Khmer text understanding and Linux desktop interfaces. Report controlled results, including unsuccessful experiments, to make the next research decision more informed."
    },
    {
      "period": "2023 - 2026",
      "title": "Bachelor of Computer Science",
      "context": "Cambodia Academy of Digital Technology",
      "summary": "Specializing in Data Science."
    }
  ],
  "researchPrinciples": [
    {
      "label": "Evidence before claims",
      "items": [
        "Ask questions that experiments can actually answer.",
        "Compare with strong, fair alternatives on unseen data.",
        "Explain unsuccessful and inconclusive outcomes as well as positive ones."
      ]
    },
    {
      "label": "Make every resource count",
      "items": [
        "Treat model size, speed and memory as design constraints.",
        "Use a simple rule when learning does not improve the result.",
        "Measure performance on the hardware the system is intended to run on."
      ]
    },
    {
      "label": "Build for people, not just benchmarks",
      "items": [
        "Connect research to understandable, inspectable systems.",
        "Evaluate the complete user workflow.",
        "Distinguish a prototype, a measured result and a deployed product."
      ]
    }
  ]
};
