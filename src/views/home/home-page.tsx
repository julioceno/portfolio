import { Header } from '@/components/layout/header/header';

import { About } from './sections/about/about';
import { Hero } from './sections/hero/hero';

export function HomePage() {
  return (
    <>
      <Header />
      <main id='inicio'>
        <Hero />
        <About />
      </main>
    </>
  );
}
