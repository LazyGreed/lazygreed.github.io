import { SiteConfig } from '../types/portfolio';

/**
 * Centralized Site Configuration
 * Edit personal identity, contact links, résumé URL, and SEO defaults here
 * without modifying any layout or page components.
 */
export const siteConfig: SiteConfig = {
  name: 'Independent Research Notebook',
  wordmark: 'SK / 0x1d1e',
  role: 'Independent Software Engineer & AI Researcher',
  location: '', // Optional: e.g. 'Phnom Penh / Remote' — leave empty to omit
  shortBio:
    'Exploring intelligent systems, language technologies, and experimental software through research and engineering.',
  email: 'contact@kosal.dev',
  links: {
    githubPrimary: 'https://github.com/0x1d1e',
    githubSecondary: 'https://github.com/LazyGreed',
    telegram: { handle: '@kanade3010', url: 'https://t.me/kanade3010' },
    x: { handle: '_kanade3010', url: 'https://x.com/_kanade3010' },
    linkedin: '', // Optional: add your LinkedIn URL here when ready
    resumeUrl: '/about#background', // Replace with a hosted PDF URL or keep '/about#background'
  },
  productionDomain: '', // Optional: e.g. 'https://yourdomain.org'
  seo: {
    titleTemplate: '%s — Living Notebook',
    defaultTitle: 'Living Notebook — Independent Engineering & AI Research',
    defaultDescription:
      'Exploring intelligent systems, language technologies, and experimental software through research and engineering.',
  },
  colophon:
    'Typeset in Instrument Sans, Instrument Serif, and IBM Plex Mono. Built with React, TypeScript, and original SVG/Canvas diagrams.',
};
