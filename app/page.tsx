import { Suspense } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import SelectedWorks from './test/page';
import About from '@/components/About';
import ExpertiseGrid from '@/components/ExpertiseGrid';
import Contact from '@/components/Contact';
import ScrollToSection from '@/components/ScrollToSection';

export default function Home() {
  return (
    <main>
      <Suspense fallback={null}>
        <ScrollToSection />
      </Suspense>
      <Navigation />
      <Hero />
      <SelectedWorks/>
      <About/>
      <ExpertiseGrid/>
      <Contact/>
      {/* <Hero /> */}
    </main>
  );
}
