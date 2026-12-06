import { useRef } from 'react';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { RESEARCH_ENTRIES } from '../data/research';
import { EDITORIAL_EASE, ScrollMaskedReveal } from './MotionPrimitives';

export function ResearchSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const secondaryCardY = useTransform(scrollYProgress, [0, 1], [26, -22]);

  return (
    <section
      id="research"
      ref={sectionRef}
      className="relative border-t border-[#211B1B]/10 bg-[#E5D8CD] py-24 text-[#211B1B] sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#211B1B]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#541322] uppercase">
              04 — RESEARCH &amp; ACADEMIC INQUIRY
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.6rem,5.5vw,4.9rem)] leading-[0.95] tracking-[-0.025em] text-[#541322]">
              <ScrollMaskedReveal>BEYOND BUILDING.</ScrollMaskedReveal>
              <ScrollMaskedReveal delay={0.08} className="italic text-[#211B1B]">
                INTO RESEARCH.
              </ScrollMaskedReveal>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#211B1B]/80 sm:text-base">
            Separating formally published conference work from ongoing empirical notebooks—because academic honesty matters as much as experimentation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {RESEARCH_ENTRIES.map((entry, idx) => {
            const isPublished = entry.status === 'Published & Presented';
            return (
              <motion.article
                key={entry.id}
                style={prefersReduced || isPublished ? undefined : { y: secondaryCardY }}
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.56, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                className={`group flex flex-col justify-between rounded-[28px] border p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9 ${
                  isPublished
                    ? 'border-[#541322]/25 bg-[#541322] text-[#F4EBDD] lg:col-span-7'
                    : 'border-[#211B1B]/16 bg-[#F4EBDD] text-[#211B1B] lg:col-span-5'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-label text-[10px] tracking-[0.16em] uppercase ${
                        isPublished
                          ? 'border-[#F4EBDD]/25 bg-[#25191B]/70 text-[#E5D8CD]'
                          : 'border-[#541322]/25 bg-[#E5D8CD] text-[#541322]'
                      }`}
                    >
                      <BookOpen className="h-3 w-3" />
                      <span>{entry.badge}</span>
                    </span>
                    <span
                      className={`font-mono-label text-xs ${
                        isPublished ? 'text-[#B78D80]' : 'text-[#541322]'
                      }`}
                    >
                      {entry.year}
                    </span>
                  </div>

                  <p
                    className={`mt-5 font-mono-label text-[11px] tracking-[0.12em] uppercase ${
                      isPublished ? 'text-[#B78D80]' : 'text-[#541322]/85'
                    }`}
                  >
                    {entry.venue}
                  </p>

                  <h3 className="mt-2.5 font-display text-3xl leading-[1.06] tracking-tight sm:text-4xl">
                    {entry.title}
                  </h3>

                  <p
                    className={`mt-4 text-sm leading-relaxed sm:text-base ${
                      isPublished ? 'text-[#E5D8CD]/88' : 'text-[#211B1B]/82'
                    }`}
                  >
                    {entry.description}
                  </p>
                </div>

                <div className="mt-8">
                  <dl
                    className={`grid grid-cols-1 gap-3 border-t pt-5 sm:grid-cols-2 ${
                      isPublished ? 'border-[#F4EBDD]/15' : 'border-[#211B1B]/14'
                    }`}
                  >
                    {entry.details.map((d) => (
                      <div key={d.label}>
                        <dt
                          className={`font-mono-label text-[9px] tracking-[0.18em] uppercase ${
                            isPublished ? 'text-[#B78D80]' : 'text-[#541322]'
                          }`}
                        >
                          {d.label}
                        </dt>
                        <dd className="mt-1 text-xs font-medium leading-snug">{d.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {entry.repoUrl && (
                    <div className="mt-6">
                      <a
                        href={entry.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/link inline-flex items-center gap-2 rounded-full border border-[#541322]/30 px-4 py-2 font-mono-label text-[10px] tracking-[0.16em] text-[#541322] uppercase transition-colors hover:bg-[#541322] hover:text-[#F4EBDD]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>INSPECT STUDY REPOSITORY</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
