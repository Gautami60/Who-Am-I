import { motion, useReducedMotion } from 'framer-motion';
import { CURRENTLY_EXPLORING } from '../data/exploring';

export function ExploringSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="exploring"
      className="relative bg-[#F4EBDD] py-20 text-[#211B1B] editorial-grain-dark sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#211B1B]/14 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#541322] uppercase">
              06 — CONTINUOUS LEARNING
            </span>
            <h2 className="mt-2.5 font-display text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[0.98] tracking-[-0.02em] text-[#541322]">
              CURRENTLY EXPLORING
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#211B1B]/72">
            Active areas of curiosity and ongoing technical study—not claims of finished mastery.
          </p>
        </div>

        <div className="divide-y divide-[#211B1B]/14 border-b border-[#211B1B]/14">
          {CURRENTLY_EXPLORING.map((topic, idx) => (
            <motion.div
              key={topic.index}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <div className="font-mono-label text-xs tracking-[0.2em] text-[#541322] sm:col-span-1">
                {topic.index}
              </div>
              <div className="font-display text-2xl tracking-tight text-[#211B1B] sm:col-span-5 sm:text-3xl">
                {topic.title}
              </div>
              <div className="text-sm leading-relaxed text-[#211B1B]/78 sm:col-span-6 sm:text-base">
                {topic.note}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
