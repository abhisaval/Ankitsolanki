import { motion } from 'motion/react';
import { Activity, ArrowUpRight, Film, Globe } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import type { InquiryService } from '../utils/portfolioLogic';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  onSelectService: (service: InquiryService) => void;
}

const ICON_MAP = {
  hms: Activity,
  video: Film,
  web: Globe,
} as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-cyan-300">
              02. Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              Three specialized crafts under one roof.
            </h2>
          </div>
          <p className="text-sm md:text-base text-slate-400 max-w-md">
            Whether you run a growing clinic, a healthcare creator channel, or a modern brand, I build the system and tell the story.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.id as keyof typeof ICON_MAP] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard
                  dataCursor="card"
                  className="gradient-border-card h-full p-7 flex flex-col justify-between gap-6 group transition-transform"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10"
                        style={{
                          background: `linear-gradient(135deg, ${service.accentFrom}33, ${service.accentTo}22)`,
                        }}
                      >
                        <Icon className="w-5 h-5 text-cyan-300 group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="font-mono-tabular text-xs text-slate-500">
                        {service.number}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="font-display text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="text-sm font-medium text-cyan-300/90">
                        {service.tagline}
                      </p>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-white/[0.06]">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="text-xs text-slate-300 flex items-start gap-2"
                        >
                          <span aria-hidden="true" className="text-violet-400 mt-0.5">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquiryService)}
                    className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-white/[0.05] border border-white/10 hover:bg-violet-600/25 hover:border-cyan-400/50 transition-colors flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>Start {service.inquiryService} Project</span>
                    <ArrowUpRight className="w-4 h-4 text-cyan-300" />
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
