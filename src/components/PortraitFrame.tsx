import { useEffect, useState } from 'react';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { EDITORIAL_EASE } from './MotionPrimitives';

const PORTRAIT_CANDIDATES = [
  '/media/portrait.jpg',
  '/media/portrait.jpeg',
  '/media/portrait.png',
  '/media/portrait.webp',
];

interface PortraitFrameProps {
  variant?: 'hero' | 'about';
  className?: string;
  innerParallaxY?: MotionValue<number>;
}

/**
 * Integrates Gautami's genuine photograph without distorting facial features,
 * skin tone, or proportions. Uses tailored natural focal framing so both her
 * face and burgundy attire sit cleanly within the editorial frame across
 * desktop and mobile viewports.
 */
export function PortraitFrame({
  variant = 'hero',
  className = '',
  innerParallaxY,
}: PortraitFrameProps) {
  const prefersReduced = useReducedMotion();
  const [resolvedSrc, setResolvedSrc] = useState<string | null>('/media/portrait.jpg');

  useEffect(() => {
    let active = true;
    (async () => {
      for (const candidate of PORTRAIT_CANDIDATES) {
        try {
          const img = new Image();
          const loaded = await new Promise<boolean>((resolve) => {
            img.onload = () => resolve(img.naturalWidth > 0);
            img.onerror = () => resolve(false);
            img.src = candidate;
          });
          if (loaded && active) {
            setResolvedSrc(candidate);
            return;
          }
        } catch {
          // continue probing
        }
      }
      if (active) setResolvedSrc(null);
    })();
    return () => {
      active = false;
    };
  }, []);

  if (resolvedSrc) {
    // Focal point tuned to natural face & upper-body framing (52% X, 66% Y)
    const cropScale = variant === 'about' ? 1.72 : 1.56;
    const cropOrigin = variant === 'about' ? '52% 62%' : '52% 66%';

    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#25191B] ${className}`}>
        <motion.div
          initial={
            prefersReduced
              ? false
              : { clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.35 }
          }
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.88, ease: EDITORIAL_EASE }}
          style={prefersReduced || !innerParallaxY ? undefined : { y: innerParallaxY }}
          className="h-full w-full"
        >
          <img
            src={resolvedSrc}
            alt="Gautami Prasad"
            style={{
              transform: `scale(${cropScale})`,
              transformOrigin: cropOrigin,
            }}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out will-change-transform group-hover:brightness-[1.02]"
          />
        </motion.div>

        {/* Subtle lower vignette only at the bottom edge for clean caption contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#25191B]/85 via-[#25191B]/30 to-transparent"
        />

        {variant === 'hero' && (
          <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between border-t border-[#F4EBDD]/22 pt-2.5 font-mono-label text-[10px] tracking-[0.18em] text-[#F4EBDD] uppercase">
            <span>{PROFILE.shortName}</span>
            <span className="text-[#E5D8CD]">BHOPAL • 2024–2028</span>
          </div>
        )}
      </div>
    );
  }

  // Fallback editorial monogram if no portrait image exists
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-7 ${
        variant === 'about'
          ? 'bg-[#541322] text-[#F4EBDD]'
          : 'bg-[#25191B]/90 text-[#F4EBDD]'
      } ${className}`}
    >
      <div className="relative flex items-start justify-between border-b border-[#F4EBDD]/14 pb-3 font-mono-label text-[10px] tracking-[0.2em] text-[#B78D80] uppercase">
        <span>INDEX // GP-28</span>
        <span>23.26°N 77.41°E</span>
      </div>

      <div className="relative my-auto py-4 text-center">
        <div className="font-display text-[7.5rem] leading-none tracking-[-0.04em] text-[#F4EBDD]/92 select-none">
          GP
        </div>
        <p className="mt-2 font-mono-label text-[10px] tracking-[0.22em] text-[#E5D8CD]/75 uppercase">
          OIST BHOPAL • CSE (DATA SCIENCE)
        </p>
      </div>
    </div>
  );
}
