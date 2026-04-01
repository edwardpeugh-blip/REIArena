import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import CreedSection from './sections/CreedSection';
import ArenaFloorSection from './sections/ArenaFloorSection';
import TierOverviewSection from './sections/TierOverviewSection';
import ContenderSection from './sections/ContenderSection';
import ChallengerSection from './sections/ChallengerSection';
import ChampionSection from './sections/ChampionSection';
import TrainingSection from './sections/TrainingSection';
import ContactSection from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Global snap configuration
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-arena-navy min-h-screen">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero - pin: true, z: 10 */}
        <HeroSection />

        {/* Section 2: Creed - pin: true, z: 11 */}
        <CreedSection />

        {/* Section 3: Arena Floor - pin: true, z: 12 */}
        <ArenaFloorSection />

        {/* Section 4: Tier Overview - pin: true, z: 13 */}
        <TierOverviewSection />

        {/* Section 5: Contender - pin: true, z: 14 */}
        <ContenderSection />

        {/* Section 6: Challenger - pin: true, z: 15 */}
        <ChallengerSection />

        {/* Section 7: Champion - pin: true, z: 16 */}
        <ChampionSection />

        {/* Section 8: Training - pin: false, z: 17 */}
        <TrainingSection />

        {/* Section 9: Contact - pin: false, z: 18 */}
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
