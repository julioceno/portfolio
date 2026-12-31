import copy from '../../reference/content/hero.en.json';
import type { Dictionary } from './dictionary';

const location = 'Rio de Janeiro, Brazil';

export const en = {
  metadata: copy.metadata,
  header: {
    ...copy.header,
    links: copy.header.links.map((link) =>
      link.href === '#stack' ? { label: 'Highlights', href: '#destaques' } : link,
    ),
    homeLabel: 'Júlio Nepomuceno, home',
    languages: { 'pt-BR': 'PT', en: 'EN' },
    social: { github: 'GitHub', linkedin: 'LinkedIn' },
  },
  hero: {
    ...copy.hero,
    resumeHref: '/resumes/resume-julio-nepomuceno-en.pdf',
  },
  about: {
    label: 'About me',
    title: ['The human side', 'of engineering.'],
    lead: "I'm Júlio Nepomuceno, a Software Engineer at Bradesco.",
    paragraphs: [
      'My experience spans high-impact banking and financial systems, APIs and production integrations. I work with backend engineering, distributed architecture and AI applied to software engineering, with a focus on reliability, consistency and system operations.',
      'Outside work, I build personal projects and explore AI agents, automation and spec-driven development to solve real problems.',
    ],
    facts: [
      { label: 'Location', value: location },
      { label: 'Specialty', value: 'Backend, architecture & AI' },
      { label: 'Languages', value: 'Portuguese · English' },
      { label: 'Certifications', value: ['AZ-900', 'DP-900', 'AZ-104'] },
    ],
  },
  footer: { location },
} satisfies Dictionary;
