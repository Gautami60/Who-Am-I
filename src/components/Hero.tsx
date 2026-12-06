import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PROFILE } from '../data/profile';
import {
  EDITORIAL_EASE,
  MagneticButton,
  MaskedLineReveal,
} from './MotionPrimitives';
import { PortraitFrame } from './PortraitFrame';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [cycleIndex, setCycleIndex] = useState(0);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltX, { stiffness: 180, damping: 24 });
  const smoothRotateY = useSpring(tiltY, { stiffness: 180, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-driven editorial choreography: split drift + layered portrait parallax
  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const topLineX = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const bottomLineX = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const heroCopyY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.16]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const backplateY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const innerImageParallax = useTransform(scrollYProgress, [0, 1], [0, -18]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % PROFILE.heroCycles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 6);
    tiltY.set(nx * 8);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] overflow-hidden bg-[#541322] text-[#F4EBDD] editorial-grain"
    >
      {/* Subtle architectural dark wine gradient depth & slow orbital hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,25,27,0.78),transparent_62%),radial-gradient(circle_at_bottom_left,rgba(183,141,128,0.14),transparent_48%)]"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -top-44 -right-44 h-[520px] w-[520px] rounded-full border border-[#F4EBDD]/7"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1380px] flex-col justify-between px-5 pt-24 pb-8 sm:px-8 sm:pt-28 lg:px-12 lg:pb-10">
        {/* Top Metadata Row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4EBDD]/15 pb-4"
        >
          <p className="font-mono-label text-[10px] tracking-[0.22em] text-[#E5D8CD]/90 uppercase sm:text-[11px]">
            {PROFILE.heroLabel}
          </p>
          <div className="flex items-center gap-3 font-mono-label text-[10px] tracking-[0.2em] text-[#B78D80] uppercase sm:text-[11px]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B78D80] opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B78D80]" />
            </span>
            <span>{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Main Hero Composition */}
        <div className="my-auto grid grid-cols-1 items-center gap-12 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
          {/* Left Typographic Lead with Masked Staggered Entrance & Scroll Drift */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { scale: headlineScale, y: heroCopyY, opacity: heroCopyOpacity }
            }
            className="lg:col-span-7"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono-label text-xs tracking-[0.24em] text-[#B78D80] uppercase">
                {PROFILE.name}
              </span>
              <span className="text-[#F4EBDD]/30" aria-hidden="true">
                —
              </span>
              <span className="inline-flex min-w-[215px] items-center rounded-full border border-[#F4EBDD]/22 bg-[#25191B]/70 px-3.5 py-1 text-xs text-[#F4EBDD]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.heroCycles[cycleIndex]}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    className="font-mono-label text-[11px] tracking-[0.08em]"
                  >
                    {PROFILE.heroCycles[cycleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(3.2rem,8vw,7.1rem)] leading-[0.92] tracking-[-0.025em] text-[#F4EBDD]">
              <motion.span style={prefersReduced ? undefined : { x: topLineX }} className="block">
                <MaskedLineReveal delay={0.14}>{PROFILE.heroHeadlineTop}</MaskedLineReveal>
              </motion.span>
              <motion.span
                style={prefersReduced ? undefined : { x: bottomLineX }}
                className="block italic text-[#E5D8CD]"
              >
                <MaskedLineReveal delay={0.26}>{PROFILE.heroHeadlineBottom}</MaskedLineReveal>
              </motion.span>
            </h1>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-2xl space-y-4"
            >
              <p className="font-display text-2xl tracking-tight text-[#B78D80] sm:text-3xl">
                {PROFILE.positioningLine}
              </p>
              <p className="max-w-xl text-base leading-relaxed text-[#E5D8CD]/88 sm:text-[17px]">
                {PROFILE.heroDescription}
              </p>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollTo('work')}
                cursorLabel="WORK"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F4EBDD] px-7 py-3.5 font-mono-label text-xs font-medium tracking-[0.18em] text-[#541322] uppercase transition-colors duration-200 hover:bg-[#E5D8CD]"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                cursorLabel="HELLO"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#F4EBDD]/30 px-7 py-3.5 font-mono-label text-xs tracking-[0.18em] text-[#F4EBDD] uppercase transition-colors duration-200 hover:border-[#F4EBDD] hover:bg-[#25191B]"
              >
                <span>LET&apos;S CONNECT</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Layered Editorial Portrait Composition with Mat, Depth & Controlled Parallax */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.24, ease: EDITORIAL_EASE }}
            style={prefersReduced ? undefined : { y: portraitY }}
            className="lg:col-span-5"
          >
            <div
              className="relative mx-auto max-w-[330px] pt-3 pr-3 pb-4 sm:max-w-[390px] sm:pt-4 sm:pr-5"
              style={{ perspective: 1100 }}
            >
              {/* Layer 1: Dark Wine architectural backing plate */}
              <motion.div
                aria-hidden="true"
                style={prefersReduced ? undefined : { y: backplateY }}
                className="absolute top-0 right-0 bottom-7 left-6 rounded-[30px] border border-[#B78D80]/35 bg-[#25191B]/72"
              />

              {/* Layer 2: Subtle warm ivory gallery mat frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 bottom-5 left-3 rounded-[28px] border border-[#F4EBDD]/18"
              />

              {/* Layer 3: Tilting foreground portrait window */}
              <motion.div
                data-cursor="GAUTAMI"
                style={
                  prefersReduced
                    ? undefined
                    : {
                        rotateX: smoothRotateX,
                        rotateY: smoothRotateY,
                        transformStyle: 'preserve-3d',
                      }
                }
                className="group relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border border-[#F4EBDD]/28 bg-[#25191B] shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
              >
                <PortraitFrame variant="hero" innerParallaxY={innerImageParallax} />

                {/* Subtle editorial corner registration ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 left-3.5 h-3 w-3 border-t border-l border-[#F4EBDD]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 h-3 w-3 border-t border-r border-[#F4EBDD]/55"
                />
              </motion.div>

              {/* Floating editorial coordinate tag */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: EDITORIAL_EASE }}
                className="relative z-10 -mt-5 ml-3 inline-flex items-center gap-2.5 rounded-full border border-[#F4EBDD]/22 bg-[#25191B]/95 px-4 py-2 font-mono-label text-[10px] tracking-[0.18em] text-[#E5D8CD] uppercase backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#B78D80]" aria-hidden="true" />
                <span>OIST BHOPAL • CSE (DATA SCIENCE)</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator & Quick Telemetry */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4EBDD]/15 pt-4"
        >
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex items-center gap-3 font-mono-label text-[10px] tracking-[0.22em] text-[#E5D8CD]/80 uppercase transition-colors hover:text-[#F4EBDD]"
          >
            <span className="inline-flex h-6 w-4 items-start justify-center rounded-full border border-[#F4EBDD]/35 p-1">
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1.5 w-0.5 rounded-full bg-[#F4EBDD]"
              />
            </span>
            <span>SCROLL TO EXPLORE</span>
          </button>

          <div className="flex items-center gap-5 font-mono-label text-[10px] tracking-[0.18em] text-[#B78D80] uppercase">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-1 transition-colors hover:text-[#F4EBDD]"
            >
              <span>GITHUB ↗</span>
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#F4EBDD] transition-all duration-200 group-hover:w-full" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-1 transition-colors hover:text-[#F4EBDD]"
            >
              <span>LINKEDIN ↗</span>
              <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#F4EBDD] transition-all duration-200 group-hover:w-full" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
