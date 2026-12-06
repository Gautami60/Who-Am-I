import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle editorial cursor follower on desktop fine-pointer devices.
 * Reads [data-cursor] attributes on interactive targets without triggering React state on move.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [role="tab"]') as HTMLElement | null;
      setLabel(cursorEl?.dataset.cursor || null);
      setIsHoveringInteractive(Boolean(interactiveEl || cursorEl));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        width: hasLabel ? 72 : isHoveringInteractive ? 36 : 16,
        height: hasLabel ? 72 : isHoveringInteractive ? 36 : 16,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-[60] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B78D80]/75 bg-[#25191B]/30 backdrop-blur-[2px] flex items-center justify-center mix-blend-normal"
    >
      {hasLabel && (
        <span className="font-mono-label text-[9px] font-medium tracking-[0.18em] text-[#F4EBDD] uppercase">
          {label}
        </span>
      )}
    </motion.div>
  );
}
