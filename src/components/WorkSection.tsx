import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  PRIMARY_PROJECTS,
  SECONDARY_PROJECTS,
  type ProjectItem,
} from '../data/projects';
import {
  CurtainReveal,
  EDITORIAL_EASE,
  MagneticButton,
  ScrollMaskedReveal,
} from './MotionPrimitives';
import { ProjectVisual } from './ProjectVisual';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeSecondaryId, setActiveSecondaryId] = useState<string>(
    SECONDARY_PROJECTS[0]?.id ?? 'gdgoist-ats-leaderboard'
  );

  return (
    <section
      id="work"
      className="relative bg-[#541322] py-24 text-[#F4EBDD] editorial-grain sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#F4EBDD]/16 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#B78D80] uppercase">
              02 — SELECTED WORK
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.94] tracking-[-0.025em] text-[#F4EBDD]">
              <ScrollMaskedReveal>Engineering Through</ScrollMaskedReveal>
              <ScrollMaskedReveal delay={0.08} className="italic text-[#E5D8CD]">
                Real Problems.
              </ScrollMaskedReveal>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#E5D8CD]/80 sm:text-base">
            Immersive case studies spanning cyclone decision support, precipitation calibration, static binary analysis, and DPDP privacy systems. Select any frame to inspect the full architecture.
          </p>
        </div>

        {/* Primary Showcase (Projects 01–04) */}
        <div className="space-y-16 lg:space-y-24">
          {PRIMARY_PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
                className="group relative overflow-hidden rounded-[32px] border border-[#F4EBDD]/16 bg-[#25191B]/78 p-6 transition-colors duration-300 hover:border-[#B78D80]/55 sm:p-9 lg:p-12"
              >
                {/* Oversized background numeral watermark */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-6 font-display text-[11rem] leading-none text-[#F4EBDD]/[0.03] transition-transform duration-700 select-none group-hover:scale-105 ${
                    isReversed ? 'left-6' : 'right-6'
                  }`}
                >
                  {project.index}
                </span>

                <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Editorial Copy */}
                  <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex flex-wrap items-center gap-3 font-mono-label text-[10px] tracking-[0.2em] uppercase">
                      <span className="text-[#B78D80]">{project.index} / 07</span>
                      <span className="text-[#F4EBDD]/30">•</span>
                      <span className="text-[#E5D8CD]/85">{project.category}</span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-4xl leading-[0.98] tracking-tight text-[#F4EBDD] sm:text-5xl">
                        {project.title}
                      </h3>
                      {project.nativeTitle && (
                        <span className="font-sans-editorial text-lg text-[#B78D80]">
                          ({project.nativeTitle})
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm font-medium text-[#B78D80]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-[#E5D8CD]/88">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-3 border-y border-[#F4EBDD]/12 py-4 sm:grid-cols-2">
                      <div>
                        <div className="font-mono-label text-[9px] tracking-[0.2em] text-[#B78D80] uppercase">
                          ROLE
                        </div>
                        <div className="mt-1 text-xs leading-relaxed text-[#F4EBDD]/90">
                          {project.role}
                        </div>
                      </div>
                      <div>
                        <div className="font-mono-label text-[9px] tracking-[0.2em] text-[#B78D80] uppercase">
                          STATUS
                        </div>
                        <div className="mt-1 text-xs leading-relaxed text-[#F4EBDD]/90">
                          {project.status}
                        </div>
                      </div>
                    </div>

                    {/* Verified Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#F4EBDD]/15 bg-[#541322]/45 px-3 py-1 font-mono-label text-[10px] tracking-[0.06em] text-[#E5D8CD] transition-colors group-hover:border-[#B78D80]/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Magnetic Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <MagneticButton
                        onClick={() => onSelectProject(project)}
                        cursorLabel="CASE"
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#F4EBDD] px-5 py-2.5 font-mono-label text-[11px] font-medium tracking-[0.16em] text-[#541322] uppercase transition-colors duration-200 hover:bg-[#E5D8CD]"
                      >
                        <span>OPEN CASE STUDY</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>

                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="LIVE"
                          className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/28 px-4 py-2.5 font-mono-label text-[11px] tracking-[0.14em] text-[#F4EBDD] uppercase transition-colors hover:border-[#F4EBDD] hover:bg-[#541322]"
                        >
                          <span>LIVE DEMO</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="CODE"
                          className="inline-flex items-center gap-2 rounded-full border border-[#F4EBDD]/28 px-4 py-2.5 font-mono-label text-[11px] tracking-[0.14em] text-[#F4EBDD] uppercase transition-colors hover:border-[#F4EBDD] hover:bg-[#541322]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>REPOSITORY</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Large Interactive Studio Frame with Curtain Reveal */}
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                    <CurtainReveal delay={0.08}>
                      <div
                        role="button"
                        tabIndex={0}
                        data-cursor="OPEN"
                        onClick={() => onSelectProject(project)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectProject(project);
                          }
                        }}
                        aria-label={`Open full case study for ${project.title}`}
                        className="cursor-pointer text-left focus-visible:outline-none"
                      >
                        <ProjectVisual project={project} />
                      </div>
                    </CurtainReveal>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Secondary Showcase — Interactive "Behind the Doors" Portal Strip */}
        <div className="mt-24 border-t border-[#F4EBDD]/16 pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>FURTHER EXPLORATIONS &amp; PORTALS</span>
              </div>
              <h3 className="mt-2 font-display text-3xl text-[#F4EBDD] sm:text-5xl">
                Phased Systems, Prototypes &amp; ML Studies
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#E5D8CD]/75 sm:text-sm">
              Inspired by interactive studio doors—select any portal below to expand its architectural diagrams, phase boundaries, and case study.
            </p>
          </div>

          {/* Interactive Expanding Doors Row */}
          <div className="grid grid-cols-1 gap-4 lg:flex lg:gap-4">
            {SECONDARY_PROJECTS.map((project) => {
              const isSelected = activeSecondaryId === project.id;
              return (
                <motion.button
                  key={project.id}
                  layout
                  type="button"
                  data-cursor={isSelected ? 'ACTIVE' : 'ENTER'}
                  onClick={() => setActiveSecondaryId(project.id)}
                  aria-pressed={isSelected}
                  transition={{ duration: prefersReduced ? 0 : 0.42, ease: EDITORIAL_EASE }}
                  className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[26px] border p-6 text-left transition-colors duration-300 ${
                    isSelected
                      ? 'border-[#B78D80] bg-[#25191B] shadow-[0_20px_50px_rgba(0,0,0,0.3)] lg:flex-[2.2]'
                      : 'border-[#F4EBDD]/16 bg-[#25191B]/48 hover:border-[#F4EBDD]/38 hover:bg-[#25191B]/80 lg:flex-1'
                  }`}
                >
                  {/* Door arch hairline accent */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-4 top-4 bottom-0 rounded-t-[120px] border-t border-x transition-opacity duration-300 ${
                      isSelected ? 'border-[#B78D80]/30 opacity-100' : 'border-[#F4EBDD]/10 opacity-45'
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between font-mono-label text-[10px] tracking-[0.2em] text-[#B78D80]">
                    <span>DOOR // {project.index}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="relative z-10 my-5">
                    <h4 className="font-display text-3xl leading-tight text-[#F4EBDD] sm:text-4xl">
                      {project.title}
                    </h4>
                    <p className="mt-2 font-mono-label text-[10px] tracking-[0.14em] text-[#E5D8CD]/75 uppercase">
                      {project.category}
                    </p>
                    {isSelected && (
                      <motion.p
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 max-w-md text-sm leading-relaxed text-[#E5D8CD]/88"
                      >
                        {project.shortDescription}
                      </motion.p>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-[#F4EBDD]/12 pt-3 font-mono-label text-[10px] tracking-[0.16em] text-[#B78D80] uppercase">
                    <span>{isSelected ? project.status : 'STEP INSIDE →'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Expanded Portal Stage Below the Doors */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {SECONDARY_PROJECTS.filter((p) => p.id === activeSecondaryId).map((project) => (
                <motion.div
                  key={project.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-[#F4EBDD]/18 bg-[#25191B] p-6 sm:p-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="font-mono-label text-[10px] tracking-[0.2em] text-[#B78D80] uppercase">
                      {project.index} — {project.status}
                    </div>
                    <h4 className="mt-3 font-display text-3xl text-[#F4EBDD] sm:text-4xl">
                      {project.subtitle}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#E5D8CD]/86 sm:text-base">
                      {project.overview}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#F4EBDD]/15 bg-[#541322]/45 px-3 py-1 font-mono-label text-[10px] text-[#E5D8CD]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <MagneticButton
                        onClick={() => onSelectProject(project)}
                        cursorLabel="CASE"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F4EBDD] px-5 py-2.5 font-mono-label text-[10px] font-medium tracking-[0.16em] text-[#541322] uppercase transition-colors hover:bg-[#E5D8CD]"
                      >
                        <span>OPEN FULL CASE STUDY</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#F4EBDD]/25 px-4 py-2.5 font-mono-label text-[10px] tracking-[0.14em] text-[#F4EBDD] uppercase hover:border-[#F4EBDD]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>REPOSITORY</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <ProjectVisual project={project} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
