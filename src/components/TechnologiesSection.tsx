import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TECH_CATEGORIES } from '../data/technologies';
import { EDITORIAL_EASE, ScrollMaskedReveal } from './MotionPrimitives';

export function TechnologiesSection() {
  const [selectedId, setSelectedId] = useState<string>('all');
  const prefersReduced = useReducedMotion();

  const visibleCategories =
    selectedId === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="tools"
      className="relative bg-[#F4EBDD] py-24 text-[#211B1B] editorial-grain-dark sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#211B1B]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#541322] uppercase">
              03 — PRACTICAL EXPOSURE
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.96] tracking-[-0.02em] text-[#541322]">
              <ScrollMaskedReveal>TOOLS, TECHNOLOGIES &amp; EXPERIMENTS</ScrollMaskedReveal>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#211B1B]/78 sm:text-base">
            Grouped by the contexts in which I have worked with or explored them—reflecting genuine project usage rather than claimed mastery.
          </p>
        </div>

        {/* Interactive Category Switcher with sliding layoutId pill */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {[
            { id: 'all', label: 'ALL DOMAINS' },
            ...TECH_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
          ].map((tab) => {
            const active = selectedId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(tab.id)}
                className={`relative rounded-full border px-4 py-2 font-mono-label text-[10px] tracking-[0.18em] uppercase transition-colors ${
                  active
                    ? 'border-[#541322] text-[#F4EBDD]'
                    : 'border-[#211B1B]/18 text-[#211B1B]/80 hover:border-[#541322]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tech-tab-pill"
                    transition={{ duration: prefersReduced ? 0 : 0.28, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-[#541322]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedId}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="space-y-10"
          >
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-3xl border border-[#211B1B]/12 bg-[#E5D8CD]/58 p-6 sm:p-8"
              >
                <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#211B1B]/12 pb-4 sm:flex-row sm:items-baseline">
                  <h3 className="font-mono-label text-xs font-medium tracking-[0.2em] text-[#541322] uppercase">
                    {category.label}
                  </h3>
                  <p className="text-sm text-[#211B1B]/72">{category.summary}</p>
                </div>

                <div className="divide-y divide-[#211B1B]/10">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group grid grid-cols-1 gap-2 py-3.5 transition-all duration-200 hover:pl-2 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <div className="font-display text-2xl tracking-tight text-[#211B1B] transition-colors group-hover:text-[#541322] sm:col-span-4">
                        {item.name}
                      </div>
                      <div className="font-mono-label text-[10px] tracking-[0.15em] text-[#541322] uppercase sm:col-span-3">
                        {item.context}
                      </div>
                      <div className="text-sm text-[#211B1B]/78 sm:col-span-5">
                        {item.evidence}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
