import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, MapPin } from 'lucide-react';
import { ANKIT_PROFILE, SKILLS_ORBIT } from '../data/portfolioData';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[420px] rounded-2xl overflow-hidden border border-white/10 bg-[#0B0C14]">
              {!imgError ? (
                <img
                  src={ANKIT_PROFILE.portraitPrimary}
                  alt="Ankit Solanki working on a laptop in a tailored suit"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-violet-950/60 to-cyan-950/40 p-8 text-center">
                  <span className="font-display text-5xl font-bold accent-gradient-text mb-2">
                    AS
                  </span>
                  <span className="text-sm text-slate-300">{ANKIT_PROFILE.name}</span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/25 to-transparent"
              />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    {ANKIT_PROFILE.name}
                  </p>
                  <p className="text-xs text-slate-300 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{ANKIT_PROFILE.location}</span>
                  </p>
                </div>
                <span className="text-xs font-medium text-cyan-300">{ANKIT_PROFILE.handle}</span>
              </div>
            </div>
          </motion.div>

          {/* Bio + Interactive Skills Orbit Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-cyan-300">
                01. About Me
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
                Engineering clinical software with a filmmaker&apos;s eye for pacing.
              </h2>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {ANKIT_PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={ANKIT_PROFILE.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/[0.06] border border-white/15 hover:bg-white/[0.12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="w-4 h-4 text-cyan-300" />
                  <span>Download Resume (PDF)</span>
                </a>
                <span className="text-xs text-slate-400">
                  Skill India Certified · Sidheshwar Infotech Alumni · Adobe CC + AI Fluent
                </span>
              </div>
            </div>

            {/* Interactive Skills Orbit & Selectable Tool Stack */}
            <div className="gradient-border-card p-6 grid sm:grid-cols-12 gap-6 items-center">
              {/* Visual Orbital Ring */}
              <div className="sm:col-span-5 flex items-center justify-center py-2">
                <div className="relative w-44 h-44 rounded-full border border-white/10 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-2 rounded-full border border-dashed border-violet-400/35"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-7 rounded-full border border-cyan-400/30"
                  />
                  <div className="text-center px-3">
                    <div className="text-[11px] text-cyan-300 font-medium">
                      {SKILLS_ORBIT[activeSkillIndex].group}
                    </div>
                    <div className="font-display text-sm font-bold text-white mt-0.5 leading-tight">
                      {SKILLS_ORBIT[activeSkillIndex].name}
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Skill Buttons */}
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs font-medium text-slate-400">
                  Core Tools & Fluency (select to inspect)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {SKILLS_ORBIT.map((item, idx) => {
                    const isActive = idx === activeSkillIndex;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setActiveSkillIndex(idx)}
                        className={`px-3 py-2 rounded-lg text-left text-xs font-medium transition-colors border truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isActive
                            ? 'bg-violet-500/20 border-cyan-400/50 text-white'
                            : 'bg-white/[0.02] border-white/[0.07] text-slate-300 hover:text-white hover:bg-white/[0.06]'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
