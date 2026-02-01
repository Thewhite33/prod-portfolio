import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import SelectedWorks from './test/page';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <SelectedWorks/>
      {/* <Hero /> */}
    </main>
  );
}
