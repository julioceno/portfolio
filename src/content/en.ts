import copy from '../../reference/content/hero.en.json';
import type { Dictionary } from './dictionary';

export const en = {
  metadata: copy.metadata,
  header: copy.header,
  hero: copy.hero,
} satisfies Dictionary;
