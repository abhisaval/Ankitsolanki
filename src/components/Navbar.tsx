import { motion, useScroll, useSpring } from 'motion/react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenInquiry: () => void;
}

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#05050A]/80 backdrop-blur-md border-b border-white/[0.07]">
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] accent-gradient-bg origin-left"
        style={{ scaleX }}
      />

      {/* Strict 3-zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#hero"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Ankit Solanki
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#about"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#services"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#work"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Work
          </a>
          <a
            href="#process"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Process
          </a>
          <a
            href="#contact"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <MagneticButton
            onClick={onOpenInquiry}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-white accent-gradient-bg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Hire Me
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
