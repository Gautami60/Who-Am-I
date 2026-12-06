import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { JOURNEY_MILESTONES, JOURNEY_YEARS } from '../data/journey';
import { EDITORIAL_EASE, ScrollMaskedReveal } from './MotionPrimitives';

export function JourneySection() {
  const [activeYear, setActiveYear] = useState<'2026' | '2025' | '2024'>('2026');
  const [direction, setDirection] = useState<number>(1);
  const prefersReduced = useReducedMotion();

  const filteredMilestones = JOURNEY_MILESTONES.filter((m) => m.year === activeYear);

  const handleSelectYear = (year: '2026' | '2025' | '2024') => {
    const prevIdx = JOURNEY_YEARS.indexOf(activeYear);
    const nextIdx = JOURNEY_YEARS.indexOf(year);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveYear(year);
  };

  return (
    <section
      id="journey"
      className="relative bg-[#25191B] py-24 text-[#F4EBDD] editorial-grain sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#F4EBDD]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#B78D80] uppercase">
              05 — LEADERSHIP, COMMUNITY &amp; MILESTONES
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.025em] text-[#F4EBDD]">
              <ScrollMaskedReveal>Community Operations</ScrollMaskedReveal>
              <ScrollMaskedReveal delay={0.08} className="italic text-[#E5D8CD]">
                &amp; Shared Momentum.
              </ScrollMaskedReveal>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#E5D8CD]/80 sm:text-base">
            From operations management at GDG on Campus OIST and anchoring at DevFest Bhopal 2026 to collaborative hackathons and open-source sprints.
          </p>
        </div>

        {/* Kinetic Year Switcher + Timeline Stream (Inspired by video's "Let's go back in time") */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Year Console */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="font-mono-label text-[10px] tracking-[0.22em] text-[#B78D80] uppercase">
                LET&apos;S STEP THROUGH TIME — SELECT YEAR
              </div>

              {/* Masked slot-roller year numeral */}
              <div className="mt-4 h-[1.02em] overflow-hidden font-display text-[clamp(5rem,11vw,9.5rem)] leading-[0.88] tracking-[-0.04em] text-[#F4EBDD]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeYear}
                    initial={prefersReduced ? false : { y: direction * 56, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? undefined : { y: -direction * 56, opacity: 0 }}
                    transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                  >
                    {activeYear}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div
                role="tablist"
                aria-label="Filter journey milestones by year"
                className="mt-7 flex flex-wrap gap-2.5"
              >
                {JOURNEY_YEARS.map((year) => {
                  const selected = year === activeYear;
                  const count = JOURNEY_MILESTONES.filter((m) => m.year === year).length;
                  return (
                    <button
                      key={year}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectYear(year)}
                      className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono-label text-xs tracking-[0.16em] transition-colors ${
                        selected
                          ? 'border-[#F4EBDD] text-[#25191B]'
                          : 'border-[#F4EBDD]/20 text-[#E5D8CD]/75 hover:border-[#B78D80] hover:text-[#F4EBDD]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="journey-year-pill"
                          transition={{ duration: prefersReduced ? 0 : 0.28, ease: EDITORIAL_EASE }}
                          className="absolute inset-0 rounded-full bg-[#F4EBDD]"
                        />
                      )}
                      <span className="relative z-10">{year}</span>
                      <span
                        className={`relative z-10 text-[10px] ${
                          selected ? 'text-[#541322]' : 'text-[#B78D80]'
                        }`}
                      >
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Core Leadership Callout */}
              <div className="mt-8 rounded-2xl border border-[#F4EBDD]/14 bg-[#541322]/40 p-5">
                <div className="font-mono-label text-[10px] tracking-[0.2em] text-[#B78D80] uppercase">
                  COMMUNITY SPOTLIGHT
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#E5D8CD]/90">
                  Serving as Operations Manager at{' '}
                  <strong className="font-medium text-[#F4EBDD]">GDG on Campus OIST</strong> and collaborating on the core organizing team for{' '}
                  <strong className="font-medium text-[#F4EBDD]">DevFest Bhopal 2026</strong> (600+ attendees) across content prep and event-day anchoring.
                </p>
              </div>
            </div>
          </div>

          {/* Right Milestones Stream */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeYear}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="space-y-5"
              >
                {filteredMilestones.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                    className="rounded-3xl border border-[#F4EBDD]/14 bg-[#1B1214]/78 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B78D80]/48 sm:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-label text-[10px] tracking-[0.18em] uppercase">
                      <span className="rounded-full border border-[#B78D80]/40 px-2.5 py-0.5 text-[#B78D80]">
                        {item.category}
                      </span>
                      <span className="text-[#E5D8CD]/65">{item.period}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#F4EBDD]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono-label text-[11px] tracking-[0.1em] text-[#B78D80] uppercase">
                      {item.organization}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#E5D8CD]/88 sm:text-base">
                      {item.summary}
                    </p>

                    {item.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#F4EBDD]/10 pt-4 text-xs leading-relaxed text-[#E5D8CD]/80 sm:text-sm">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#B78D80]"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
