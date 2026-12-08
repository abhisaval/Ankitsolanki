import { motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ANKIT_PROFILE, HERO_METRICS, SKILLS_MARQUEE } from '../data/portfolioData';
import { HeroCanvas3D } from './HeroCanvas3D';
import { MagneticButton } from './MagneticButton';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const headline = 'Ankit Solanki';
  const letters = headline.split('');

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-14 flex flex-col justify-between overflow-hidden"
    >
      {/* Interactive 3D particle wave background */}
      <HeroCanvas3D />

      {/* Soft glowing gradient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-violet-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/5 w-[440px] h-[440px] rounded-full bg-cyan-500/15 blur-[130px]"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 my-auto py-12">
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm md:text-base font-medium text-cyan-300/90 mb-5 tracking-wide"
          >
            Hospital Systems · Video Editing · Website Development
          </motion.p>

          {/* Per-letter staggered name reveal */}
          <h1
            aria-label={headline}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.98] text-white mb-6"
          >
            {letters.map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.04 * i,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h1>

          {/* Core Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug max-w-3xl text-balance mb-5"
          >
            <span className="accent-gradient-text">{ANKIT_PROFILE.tagline}</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg text-slate-300/90 max-w-2xl leading-relaxed mb-9"
          >
            {ANKIT_PROFILE.subHeadline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white accent-gradient-bg shadow-lg shadow-violet-900/30 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              href="#work"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-slate-100 bg-white/[0.05] border border-white/15 hover:bg-white/[0.1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>View Work</span>
              <ArrowDownRight className="w-4 h-4 text-cyan-300" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Proof Strip + Skills Marquee */}
      <div className="relative z-10 space-y-8">
        {/* 4-column quantitative proof strip */}
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 py-6 border-y border-white/10">
            {HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                  <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                </div>
                <p className="text-xs sm:text-sm text-slate-400">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Continuous skills marquee */}
        <div className="w-full overflow-hidden border-b border-white/[0.06] py-3.5 bg-white/[0.015]">
          <div className="animate-marquee flex items-center gap-8 text-sm font-medium text-slate-400">
            {[...SKILLS_MARQUEE, ...SKILLS_MARQUEE].map((skill, idx) => (
              <span key={`${skill}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="hover:text-cyan-300 transition-colors">{skill}</span>
                <span aria-hidden="true" className="text-violet-400/60">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
