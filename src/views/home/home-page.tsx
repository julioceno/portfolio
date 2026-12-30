import { Header } from '@/components/layout/header/header';

import { Hero } from './sections/hero/hero';

export function HomePage() {
  return (
    <>
      <Header />
      <main id='inicio'>
        <Hero />
      </main>
    </>
  );
}
