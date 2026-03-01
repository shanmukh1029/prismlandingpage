/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import Lenis from 'lenis';
import GrainOverlay from './components/GrainOverlay';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Work from './components/Work';
import Mission from './components/Mission';
import Prism from './components/Prism';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5, // Adjusted to reduce lag feeling on touch devices
      syncTouch: true, // helps with sync issues on touchpads
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative w-full overflow-hidden bg-[var(--color-paper)] antialiased selection:bg-[var(--color-coral)] selection:text-white">
      <Navigation />
      <GrainOverlay />
      <Hero id="hero" />
      <Mission id="mission" />
      <Work id="work" />
      <Prism id="prism" />
      <Testimonial />
      <Footer id="contact" />
    </main>
  );
}
