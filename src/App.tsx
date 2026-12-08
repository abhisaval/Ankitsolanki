import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import type { ProjectItem } from './data/portfolioData';
import type { InquiryService } from './utils/portfolioLogic';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectLightbox } from './components/ProjectLightbox';
import { InquiryModal } from './components/InquiryModal';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState<InquiryService>(
    'Hospital Management'
  );
  const [inquiryBudget, setInquiryBudget] = useState('$500 – $1,500');

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const openInquiryWith = (service?: InquiryService, budget?: string) => {
    if (service) setInquiryService(service);
    if (budget) setInquiryBudget(budget);
    setInquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-state={preloaderDone ? 'ready' : 'loading'}
        className="relative min-h-screen bg-[#05050A] text-slate-100"
      >
        {/* Subtle noise grain overlay */}
        <div
          aria-hidden="true"
          className="noise-overlay fixed inset-0 z-30 opacity-60 pointer-events-none"
        />

        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />

        <Navbar onOpenInquiry={() => openInquiryWith()} />

        <main>
          <HeroSection onOpenInquiry={() => openInquiryWith()} />
          <AboutSection />
          <ServicesSection
            onSelectService={(svc) => openInquiryWith(svc)}
          />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ProcessSection />
          <TestimonialsSection />
          <FaqSection />
        </main>

        <ContactFooter onOpenInquiry={() => openInquiryWith()} />

        <ProjectLightbox
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestSimilar={(svc) => openInquiryWith(svc)}
        />

        <InquiryModal
          open={inquiryOpen}
          initialService={inquiryService}
          initialBudget={inquiryBudget}
          onOpen={() => setInquiryOpen(true)}
          onClose={() => setInquiryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
