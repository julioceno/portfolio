import copy from '../../reference/content/hero.en.json';
import type { Dictionary } from './dictionary';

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
} satisfies Dictionary;
