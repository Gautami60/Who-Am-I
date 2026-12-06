import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { EDITORIAL_EASE, MagneticButton } from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const prefersReduced = useReducedMotion();

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#25191B]/97 text-[#F4EBDD] backdrop-blur-md"
        >
          {/* Sticky Modal Header */}
          <div className="sticky top-0 z-10 border-b border-[#F4EBDD]/14 bg-[#25191B]/94 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono-label text-[10px] tracking-[0.2em] text-[#B78D80] uppercase sm:text-[11px]">
                <span>CASE STUDY // {project.index}</span>
                <span className="hidden text-[#F4EBDD]/30 sm:inline">•</span>
                <span className="hidden text-[#E5D8CD] sm:inline">{project.category}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono-label text-[9px] tracking-[0.16em] text-[#E5D8CD]/55 uppercase md:inline">
                  ESC TO CLOSE • ←/→ SWITCH
                </span>
                <MagneticButton
                  onClick={onClose}
                  cursorLabel="EXIT"
                  ariaLabel="Close case study"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/25 px-3.5 py-1.5 font-mono-label text-[10px] tracking-[0.16em] text-[#F4EBDD] uppercase transition-colors hover:border-[#F4EBDD] hover:bg-[#541322]"
                >
                  <span>CLOSE</span>
                  <X className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Case Study Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              className="mx-auto max-w-[1180px] px-5 py-10 sm:px-8 sm:py-14"
            >
              {/* Title & Meta */}
              <div className="border-b border-[#F4EBDD]/14 pb-8">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2
                    id="case-study-title"
                    className="font-display text-4xl leading-[0.98] tracking-tight text-[#F4EBDD] sm:text-6xl"
                  >
                    {project.title}
                  </h2>
                  {project.nativeTitle && (
                    <span className="text-2xl text-[#B78D80]">({project.nativeTitle})</span>
                  )}
                </div>
                <p className="mt-3 text-lg text-[#B78D80] sm:text-xl">{project.subtitle}</p>

                <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#F4EBDD]/14 bg-[#541322]/35 p-5 sm:grid-cols-3">
                  <div>
                    <div className="font-mono-label text-[9px] tracking-[0.2em] text-[#B78D80] uppercase">
                      MY CONTRIBUTION
                    </div>
                    <div className="mt-1 text-sm text-[#F4EBDD]">{project.role}</div>
                  </div>
                  <div>
                    <div className="font-mono-label text-[9px] tracking-[0.2em] text-[#B78D80] uppercase">
                      IMPLEMENTATION STATUS
                    </div>
                    <div className="mt-1 text-sm text-[#F4EBDD]">{project.status}</div>
                  </div>
                  <div>
                    <div className="font-mono-label text-[9px] tracking-[0.2em] text-[#B78D80] uppercase">
                      YEAR &amp; LINKS
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3">
                      <span className="text-sm text-[#E5D8CD]">{project.year}</span>
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] tracking-[0.14em] text-[#B78D80] uppercase underline underline-offset-4 hover:text-[#F4EBDD]"
                        >
                          <Github className="h-3 w-3" />
                          <span>GITHUB</span>
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] tracking-[0.14em] text-[#B78D80] uppercase underline underline-offset-4 hover:text-[#F4EBDD]"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>LIVE DEMO</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Preview */}
              <div className="my-9">
                <ProjectVisual project={project} interactive3D={false} />
                {project.honestyNote && (
                  <p className="mt-3 font-mono-label text-[11px] leading-relaxed text-[#B78D80]">
                    NOTE: {project.honestyNote}
                  </p>
                )}
              </div>

              {/* Structured Case Study Grid */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-8 lg:col-span-7">
                  <section>
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      01 / PROJECT OVERVIEW
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#E5D8CD]/92">
                      {project.overview}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      02 / PROBLEM BEING ADDRESSED
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#E5D8CD]/88">
                      {project.problem}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      03 / WHY THE PROBLEM MATTERS
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#E5D8CD]/88">
                      {project.whyItMatters}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      04 / MY ROLE &amp; CONTRIBUTION
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#E5D8CD]/92">
                      {project.contribution}
                    </p>
                  </section>

                  <section>
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      05 / TECHNICAL APPROACH
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#E5D8CD]/88">
                      {project.technicalApproach}
                    </p>
                  </section>
                </div>

                <div className="space-y-7 lg:col-span-5">
                  {project.architectureSteps && project.architectureSteps.length > 0 && (
                    <section className="rounded-2xl border border-[#F4EBDD]/14 bg-[#1B1214]/80 p-6">
                      <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                        06 / ARCHITECTURE &amp; WORKFLOW
                      </h3>
                      <div className="mt-4 space-y-4">
                        {project.architectureSteps.map((step) => (
                          <div
                            key={step.stage}
                            className="border-l border-[#B78D80]/45 pl-3.5"
                          >
                            <div className="font-mono-label text-[10px] tracking-[0.14em] text-[#F4EBDD] uppercase">
                              {step.stage}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#E5D8CD]/80">
                              {step.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  <section className="rounded-2xl border border-[#F4EBDD]/14 bg-[#541322]/30 p-6">
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      07 / VERIFIED TECHNOLOGIES
                    </h3>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#F4EBDD]/18 bg-[#25191B] px-3 py-1 font-mono-label text-[10px] text-[#F4EBDD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-2xl border border-[#F4EBDD]/14 bg-[#1B1214]/80 p-6">
                    <h3 className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                      08 / CHALLENGES &amp; LEARNING
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#E5D8CD]/88">
                      {project.challengesAndLearning}
                    </p>
                  </section>
                </div>
              </div>

              {/* Footer Prev/Next Navigation */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4EBDD]/14 pt-6">
                {prevProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="group inline-flex items-center gap-2.5 font-mono-label text-xs tracking-[0.14em] text-[#E5D8CD] uppercase transition-colors hover:text-[#F4EBDD]"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#B78D80] transition-transform group-hover:-translate-x-1" />
                    <span>PREV: {prevProject.title}</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group inline-flex items-center gap-2.5 font-mono-label text-xs tracking-[0.14em] text-[#E5D8CD] uppercase transition-colors hover:text-[#F4EBDD]"
                  >
                    <span>NEXT: {nextProject.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#B78D80] transition-transform group-hover:translate-x-1" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
