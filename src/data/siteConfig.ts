import { SiteConfig } from '../types/portfolio';

export const siteConfig: SiteConfig = {
  wordmark: 'SK / 0x1d1e',
  role: 'Machine Learning Engineer & AI Researcher',
  email: 'contact@kosal.dev',
  links: {
    githubPrimary: 'https://github.com/0x1d1e',
    githubSecondary: 'https://github.com/LazyGreed',
    telegram: { handle: '@kanade3010', url: 'https://t.me/kanade3010' },
    x: { handle: '_kanade3010', url: 'https://x.com/_kanade3010' },
    linkedin: '',
  },
  productionDomain: '',
  seo: {
    titleTemplate: '%s | Living Notebook',
    defaultTitle: 'Living Notebook | Machine Learning Engineering & AI Research',
    defaultDescription:
      'Machine learning engineer building efficient document AI for Khmer and English, compact language models and verifiable AI-agent systems.',
  },
  colophon:
    'Typeset in Instrument Sans, Instrument Serif, and IBM Plex Mono. Built with React, TypeScript, and custom SVG and MathML figures.',
};
