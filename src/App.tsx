import { useEffect } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { Navigation } from '@/components/Navigation';
import { CustomCursor } from '@/components/CustomCursor';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Included } from '@/sections/Included';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';

export default function App() {
  useLenis();

  // Add reduce-motion class to body for CSS cursor rules
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      document.body.classList.toggle('reduce-motion', mq.matches);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <div className="relative bg-mist">
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Included />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
