import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { CurtainReveal, EDITORIAL_EASE, ScrollMaskedReveal } from './MotionPrimitives';
import { PortraitFrame } from './PortraitFrame';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const dossierY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F4EBDD] py-24 text-[#211B1B] editorial-grain-dark sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Eyebrow */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="mb-12 flex items-center justify-between border-b border-[#211B1B]/15 pb-4"
        >
          <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#541322] uppercase">
            {PROFILE.about.label}
          </span>
          <span className="font-mono-label text-[11px] tracking-[0.18em] text-[#211B1B]/60 uppercase">
            {PROFILE.location}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Story */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-[#541322]">
              <ScrollMaskedReveal>{PROFILE.about.heading}</ScrollMaskedReveal>
            </h2>

            <div className="mt-9 space-y-6 text-base leading-[1.78] text-[#211B1B]/85 sm:text-[17px]">
              {PROFILE.about.paragraphs.map((para, index) => (
                <motion.p
                  key={index}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.52,
                    delay: index * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className={index === 0 ? 'text-lg font-medium text-[#211B1B] sm:text-xl' : ''}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Editorial Academic & Engineering Dossier with Integrated Portrait Feature */}
          <motion.aside
            style={prefersReduced ? undefined : { y: dossierY }}
            className="lg:col-span-5"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="rounded-3xl border border-[#211B1B]/14 bg-[#E5D8CD]/70 p-7 sm:p-9"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#211B1B]/14 pb-3.5">
                <span className="font-mono-label text-[10px] tracking-[0.22em] text-[#541322] uppercase">
                  ACADEMIC &amp; ENGINEERING DOSSIER
                </span>
                <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#211B1B]/55 uppercase">
                  OIST BHOPAL
                </span>
              </div>

              {/* Art-directed portrait inset keeping face & burgundy attire centered */}
              <CurtainReveal className="mb-6">
                <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#541322]/22">
                  <PortraitFrame variant="about" />
                  <div className="absolute right-3.5 bottom-3 left-3.5 flex items-center justify-between font-mono-label text-[9px] tracking-[0.18em] text-[#F4EBDD] uppercase">
                    <span>{PROFILE.shortName}</span>
                    <span className="text-[#E5D8CD]">BHOPAL, INDIA</span>
                  </div>
                </div>
              </CurtainReveal>

              <dl className="divide-y divide-[#211B1B]/12">
                {PROFILE.about.dossier.map((item) => (
                  <div
                    key={item.label}
                    className="group relative py-3.5 transition-transform duration-200 first:pt-0 last:pb-0 hover:translate-x-1"
                  >
                    <dt className="font-mono-label text-[10px] tracking-[0.2em] text-[#541322]/85 uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl tracking-tight text-[#211B1B]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-2xl border border-[#541322]/18 bg-[#F4EBDD] p-4">
                <p className="font-mono-label text-[10px] tracking-[0.18em] text-[#541322] uppercase">
                  WORKING PRINCIPLE
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#211B1B]/80">
                  Understanding the problem deeply before writing code—combining experimentation, software discipline, and honest evaluation.
                </p>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
