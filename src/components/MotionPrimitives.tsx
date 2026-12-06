import { useRef, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MaskedLineRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Slides typography upward out of an overflow-hidden baseline mask.
 */
export function MaskedLineReveal({
  children,
  delay = 0,
  className = '',
}: MaskedLineRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={prefersReduced ? false : { y: '108%', opacity: 0.2 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: prefersReduced ? 0 : 0.72,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface ScrollMaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollMaskedReveal({
  children,
  delay = 0,
  className = '',
}: ScrollMaskedRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: prefersReduced ? 0 : 0.68,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface CurtainRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Unmasks media/visuals using an editorial vertical clip-path curtain.
 */
export function CurtainReveal({
  children,
  delay = 0,
  className = '',
}: CurtainRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        prefersReduced
          ? false
          : { clipPath: 'inset(12% 0% 12% 0% round 20px)', opacity: 0.4, scale: 1.03 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReduced ? 0 : 0.85,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  cursorLabel?: string;
}

/**
 * Subtle pointer-reactive magnetic wrapper for primary buttons and interactive badges.
 */
export function MagneticWrap({
  children,
  className = '',
  strength = 0.24,
  cursorLabel,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      data-cursor={cursorLabel}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.24,
  onClick,
  type = 'button',
  ariaLabel,
  cursorLabel,
}: MagneticButtonProps) {
  return (
    <MagneticWrap strength={strength} cursorLabel={cursorLabel}>
      <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
        {children}
      </button>
    </MagneticWrap>
  );
}

/**
 * Scroll-linked horizontal kinetic ribbon separating major narrative chapters.
 */
export function ScrollKineticRibbon({
  items,
  variant = 'burgundy',
}: {
  items: string[];
  variant?: 'burgundy' | 'ivory' | 'wine';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-16%']);

  const theme =
    variant === 'ivory'
      ? 'bg-[#E5D8CD] text-[#541322] border-[#211B1B]/12'
      : variant === 'wine'
        ? 'bg-[#25191B] text-[#E5D8CD] border-[#F4EBDD]/14'
        : 'bg-[#3D0D18] text-[#F4EBDD] border-[#F4EBDD]/14';

  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`overflow-hidden border-y py-4 select-none ${theme}`}
    >
      <motion.div
        style={prefersReduced ? undefined : { x }}
        className="flex w-max items-center gap-8 whitespace-nowrap"
      >
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-2xl tracking-tight italic sm:text-3xl">
              {text}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#B78D80]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
