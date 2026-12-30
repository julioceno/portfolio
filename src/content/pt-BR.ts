import copy from '../../reference/content/hero.pt-BR.json';
import type { Dictionary } from './dictionary';

export const ptBR = {
  metadata: copy.metadata,
  header: {
    ...copy.header,
    links: copy.header.links.map((link) =>
      link.href === '#stack' ? { label: 'Destaques', href: '#destaques' } : link,
    ),
    homeLabel: 'Júlio Nepomuceno, início',
    languages: { 'pt-BR': 'PT', en: 'EN' },
    social: { github: 'GitHub', linkedin: 'LinkedIn' },
  },
  hero: {
    ...copy.hero,
    resumeHref: '/resumes/curriculo-julio-nepomuceno.pdf',
  },
} satisfies Dictionary;
