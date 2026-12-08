import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import type { InquiryService } from '../utils/portfolioLogic';
import { HmsPreviewWidget } from './HmsPreviewWidget';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (service: InquiryService) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onRequestSimilar,
}: ProjectLightboxProps) {
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    setGalleryIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const mapCategoryToInquiry = (
    category: ProjectItem['category']
  ): InquiryService => {
    if (category === 'Website Development') return 'Website';
    return category;
  };

  const images =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project?.imageSrc
      ? [project.imageSrc]
      : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B0C14] border border-white/15 shadow-2xl"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#0B0C14]/95 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400 min-w-0">
                <span className="text-cyan-300 font-semibold shrink-0">
                  {project.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular shrink-0">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 p-6 md:p-8">
              {/* Left Media Stage */}
              <div className="lg:col-span-6">
                {project.mediaType === 'video' && project.videoSrc ? (
                  <div className="rounded-xl overflow-hidden bg-black border border-white/10 flex items-center justify-center max-h-[540px]">
                    <video
                      src={project.videoSrc}
                      controls
                      autoPlay
                      playsInline
                      className="w-full max-h-[540px] object-contain"
                    />
                  </div>
                ) : project.mediaType === 'hms-ui' && project.hmsVariant ? (
                  <div className="rounded-xl overflow-hidden border border-white/10 min-h-[380px]">
                    <HmsPreviewWidget variant={project.hmsVariant} interactive />
                    <div className="px-4 py-2.5 bg-white/[0.03] border-t border-white/10 text-[11px] text-slate-400">
                      Interactive demo preview — click rows above to inspect live patient/billing states.
                    </div>
                  </div>
                ) : images.length > 0 ? (
                  <div className="space-y-3">
                    <div className="relative rounded-xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center max-h-[520px]">
                      <img
                        src={images[galleryIdx]}
                        alt={`${project.title} preview ${galleryIdx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full max-h-[520px] object-contain"
                      />
                      {images.length > 1 && (
                        <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryIdx(
                                (prev) => (prev - 1 + images.length) % images.length
                              )
                            }
                            aria-label="Previous image"
                            className="pointer-events-auto p-2 rounded-full bg-black/75 text-white border border-white/15 hover:bg-black"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryIdx((prev) => (prev + 1) % images.length)
                            }
                            aria-label="Next image"
                            className="pointer-events-auto p-2 rounded-full bg-black/75 text-white border border-white/15 hover:bg-black"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    {images.length > 1 && (
                      <div className="flex items-center justify-center gap-2">
                        {images.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            aria-label={`View slide ${idx + 1}`}
                            onClick={() => setGalleryIdx(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === galleryIdx
                                ? 'w-6 bg-cyan-400'
                                : 'w-2 bg-white/25 hover:bg-white/45'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>

              {/* Right Details Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">{project.role}</p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="rounded-xl p-4 bg-white/[0.03] border border-white/10">
                    <div className="text-xs text-slate-400 mb-1">Measured Impact</div>
                    <div className="text-sm font-semibold text-cyan-300">
                      {project.impact}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Key Highlights
                    </div>
                    <ul className="space-y-2">
                      {project.highlights.map((h) => (
                        <li key={h} className="text-sm text-slate-300 flex gap-2.5">
                          <span aria-hidden="true" className="text-violet-400">
                            —
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <div className="text-xs text-slate-400">
                      Tools & Stack: <span className="text-slate-200">{project.stack.join(' · ')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      const mapped = mapCategoryToInquiry(project.category);
                      onClose();
                      onRequestSimilar(mapped);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold text-white accent-gradient-bg hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span>Book Similar Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-3 rounded-xl text-xs font-semibold text-slate-300 bg-white/[0.05] border border-white/10 hover:text-white transition-colors"
                  >
                    Back to Work
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
