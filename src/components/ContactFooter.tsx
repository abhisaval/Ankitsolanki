import { motion } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { ANKIT_PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface ContactFooterProps {
  onOpenInquiry: () => void;
}

export function ContactFooter({ onOpenInquiry }: ContactFooterProps) {
  const whatsappDirect = `https://wa.me/91${ANKIT_PROFILE.phoneDigits}?text=${encodeURIComponent(
    "Hi Ankit! I saw your portfolio and would like to discuss a project."
  )}`;

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 border-t border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[640px] h-[300px] bg-gradient-to-t from-violet-700/20 via-cyan-600/10 to-transparent blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-cyan-300">
              07. Contact
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[0.98] text-balance"
            >
              Let&apos;s work{' '}
              <span className="accent-gradient-text">together.</span>
            </motion.h2>
            <p className="text-base md:text-lg text-slate-400 max-w-xl leading-relaxed">
              Have a hospital workflow to digitize, video series to scale, or website to launch? Reach out directly or send a project brief.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white accent-gradient-bg hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Start a Project Inquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-100 bg-white/[0.05] border border-white/15 hover:bg-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <MessageCircle className="w-4 h-4 text-cyan-300" />
                <span>Chat on WhatsApp</span>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <a
              href={`mailto:${ANKIT_PROFILE.email}`}
              className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition-colors group"
            >
              <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-slate-400">Email</div>
                <div className="text-sm font-medium text-white truncate group-hover:text-cyan-300 transition-colors">
                  {ANKIT_PROFILE.email}
                </div>
              </div>
            </a>

            <a
              href={`tel:+91${ANKIT_PROFILE.phoneDigits}`}
              className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition-colors group"
            >
              <Phone className="w-4 h-4 text-violet-300 shrink-0" />
              <div>
                <div className="text-[11px] text-slate-400">Phone & WhatsApp</div>
                <div className="font-mono-tabular text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                  {ANKIT_PROFILE.phoneDisplay}
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {ANKIT_PROFILE.name}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={ANKIT_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={ANKIT_PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram ({ANKIT_PROFILE.handle})
            </a>
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={ANKIT_PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
