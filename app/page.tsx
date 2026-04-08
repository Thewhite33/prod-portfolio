import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import SelectedWorks from './test/page';
import About from '@/components/About';
import ExpertiseGrid from '@/components/ExpertiseGrid';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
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
