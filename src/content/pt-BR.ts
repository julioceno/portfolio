import copy from '../../reference/content/hero.pt-BR.json';
import type { Dictionary } from './dictionary';

const location = 'Rio de Janeiro, Brasil';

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
  about: {
    label: 'Sobre mim',
    title: ['O lado humano', 'da engenharia.'],
    lead: 'Sou Júlio Nepomuceno, engenheiro de software no Bradesco.',
    paragraphs: [
      'Minha experiência passa pelo desenvolvimento de sistemas bancários e financeiros de alto impacto, APIs e integrações em produção. Atuo com backend, arquitetura distribuída e inteligência artificial aplicada à engenharia de software, com atenção à confiabilidade, consistência e operação dos sistemas.',
      'Fora do trabalho, desenvolvo projetos próprios e exploro agentes de IA, automação e desenvolvimento orientado a especificações para resolver problemas reais.',
    ],
    facts: [
      { label: 'Base', value: location },
      { label: 'Especialidade', value: 'Backend, arquitetura & IA' },
      { label: 'Idiomas', value: 'Português · Inglês' },
      { label: 'Certificações', value: ['AZ-900', 'DP-900', 'AZ-104'] },
    ],
  },
  footer: { location },
} satisfies Dictionary;
