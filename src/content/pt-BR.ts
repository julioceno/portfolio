import copy from '../../reference/content/hero.pt-BR.json';
import type { Dictionary } from './dictionary';

export const ptBR = {
  metadata: copy.metadata,
  header: copy.header,
  hero: copy.hero,
} satisfies Dictionary;
