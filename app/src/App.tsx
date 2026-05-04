import { useEffect, useState } from 'react';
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
import LeadModal, { type LeadModalConfig } from './components/LeadModal';

gsap.registerPlugin(ScrollTrigger);

function App() {
  // ── Modal state — lifted to App, fully isolated from GSAP tree ──────────
  const [modalConfig, setModalConfig] = useState<LeadModalConfig | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (config: LeadModalConfig) => {
    console.log('[Arena] onOpenModal called with config:', config);
    setModalConfig(config);
    setModalOpen(true);
    console.log('[Arena] modalConfig set, modalOpen should be true');
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  // ── GSAP snap setup ──────────────────────────────────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);

      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;
            return pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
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

      {/* Single modal instance — lives at App root, zero contact with GSAP */}
      {(() => { console.log('[Arena] LeadModal props — isOpen:', modalOpen, 'config:', modalConfig); return null; })()}
      <LeadModal
        config={modalConfig}
        isOpen={modalOpen}
        onClose={closeModal}
      />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        <HeroSection />
        <CreedSection />
        <ArenaFloorSection />
        <TierOverviewSection onOpenModal={openModal} />
        <ContenderSection onOpenModal={openModal} />
        <ChallengerSection onOpenModal={openModal} />
        <ChampionSection onOpenModal={openModal} />
        <TrainingSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
