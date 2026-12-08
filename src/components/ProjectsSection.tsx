import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { filterProjects, type ServiceCategory } from '../utils/portfolioLogic';
import { TiltCard } from './TiltCard';
import { HmsPreviewWidget } from './HmsPreviewWidget';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Hospital Management',
  'Video Editing',
  'Website Development',
];

function ProjectMediaCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseEnter = () => {
    if (project.mediaType === 'video' && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (project.mediaType === 'video' && videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <TiltCard
      dataCursor={project.mediaType === 'video' ? 'video' : 'card'}
      className="gradient-border-card h-full overflow-hidden flex flex-col justify-between group"
    >
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex flex-col h-full"
      >
        {/* Visual Preview Surface */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#080911] border-b border-white/[0.06]">
          {project.mediaType === 'video' && project.videoSrc ? (
            <>
              <video
                ref={videoRef}
                src={project.videoSrc}
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0C14] via-transparent to-black/30"
              />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/70 border border-white/15 text-[11px] font-medium text-white">
                <Play className="w-3 h-3 text-cyan-300 fill-cyan-300" />
                <span>Hover preview · Click to watch</span>
              </div>
            </>
          ) : project.mediaType === 'hms-ui' && project.hmsVariant ? (
            <HmsPreviewWidget variant={project.hmsVariant} />
          ) : !imgFailed && project.imageSrc ? (
            <>
              <img
                src={project.imageSrc}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0C14]/85 via-transparent to-transparent"
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-violet-950/50 to-cyan-950/30">
              <span className="font-display text-xl font-bold text-white">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Card Copy & Action */}
        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-400 min-w-0">
              <span className="text-cyan-300 font-medium whitespace-nowrap shrink-0">
                {project.category}
              </span>
              <span aria-hidden="true" className="shrink-0">·</span>
              <span className="truncate">{project.client}</span>
              <span aria-hidden="true" className="shrink-0">·</span>
              <span className="font-mono-tabular whitespace-nowrap shrink-0">
                {project.year}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-white leading-snug">
              {project.title}
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
              {project.summary}
            </p>
          </div>

          <div className="space-y-4 pt-3 border-t border-white/[0.06]">
            <div className="text-xs text-slate-300">
              <span className="text-slate-500">Outcome: </span>
              <span className="font-medium text-white">{project.impact}</span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] text-slate-400 truncate">
                {project.stack.join(' · ')}
              </span>

              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Inspect ${project.title}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-white/[0.06] border border-white/10 hover:bg-violet-600/30 hover:border-cyan-400/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Inspect</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const filtered = filterProjects(PROJECTS, activeCategory);

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-cyan-300">
              03. Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance">
              Hospital systems, cut reels, and web launches.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by service"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-project-filter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg accent-gradient-bg -z-10"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered Showcase Grid */}
        <motion.div
          layout
          data-testid="projects-grid"
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectMediaCard project={project} onSelect={onSelectProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
