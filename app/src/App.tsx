import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import NotFound from './pages/NotFound';
import Seo from './components/Seo';
import SectionFade from './components/SectionFade';
import { scrollToId } from './lib/motion';

function HomeHashScroll() {
  const { hash } = useLocation();

  useEffect(() => {
    const id = hash.replace(/^#/, '');
    if (!id) return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      scrollToId(id);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return null;
}

function App() {
  const [modalConfig, setModalConfig] = useState<LeadModalConfig | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (config: LeadModalConfig) => {
    setModalConfig(config);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const homePage = (
    <div className="relative bg-arena-navy min-h-screen">
      <div className="grain-overlay" aria-hidden="true" />

      <LeadModal
        config={modalConfig}
        isOpen={modalOpen}
        onClose={closeModal}
      />

      <Navigation />
      <HomeHashScroll />

      <main className="relative">
        <HeroSection />
        <CreedSection />
        <ArenaFloorSection />
        <TierOverviewSection onOpenModal={openModal} />
        <TrainingSection onOpenModal={openModal} />
        <ContenderSection onOpenModal={openModal} />
        <ChallengerSection onOpenModal={openModal} />
        <ChampionSection onOpenModal={openModal} />
        <ContactSection />
      </main>
      <SectionFade />
    </div>
  );

  return (
    <>
      <Seo />
      <Routes>
        <Route path="/" element={homePage} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
