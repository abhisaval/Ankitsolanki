import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-24 md:py-32 border-y border-white/[0.06] bg-white/[0.015]"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-cyan-300">
              04. Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              From raw idea to shipped production in four crisp phases.
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Structured sprints so hospitals, doctors, and founders always know what ships next.
          </p>
        </div>

        {/* Scroll-linked horizontal progress bar on desktop */}
        <div className="hidden lg:block relative h-[2px] w-full bg-white/10 mb-10 rounded-full overflow-hidden">
          <motion.div
            aria-hidden="true"
            className="h-full accent-gradient-bg origin-left"
            style={{ scaleX: lineScale }}
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="gradient-border-card p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-semibold text-cyan-300">
                    {step.number}. {step.phase}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-slate-400">
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.06] text-xs text-slate-300">
                <span className="text-slate-500">Deliverable: </span>
                <span>{step.output}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
