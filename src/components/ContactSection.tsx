import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import {
  EDITORIAL_EASE,
  MagneticButton,
  MagneticWrap,
  ScrollMaskedReveal,
} from './MotionPrimitives';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#541322] pt-24 pb-10 text-[#F4EBDD] editorial-grain sm:pt-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="border-b border-[#F4EBDD]/18 pb-16">
          <span className="font-mono-label text-[11px] tracking-[0.22em] text-[#B78D80] uppercase">
            07 — CONTACT
          </span>

          <h2 className="mt-4 max-w-5xl font-display text-[clamp(3rem,7.8vw,6.8rem)] leading-[0.92] tracking-[-0.025em] text-[#F4EBDD]">
            <ScrollMaskedReveal>HAVE SOMETHING</ScrollMaskedReveal>
            <ScrollMaskedReveal delay={0.08} className="italic text-[#E5D8CD]">
              INTERESTING IN MIND?
            </ScrollMaskedReveal>
          </h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E5D8CD]/88 sm:text-lg"
          >
            Always open to thoughtful conversations, collaborations, research opportunities, and interesting problems worth solving.
          </motion.p>

          {/* Primary Magnetic CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticWrap cursorLabel="MAIL">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-3 rounded-full bg-[#F4EBDD] px-7 py-3.5 font-mono-label text-xs font-medium tracking-[0.16em] text-[#541322] uppercase transition-colors duration-200 hover:bg-[#E5D8CD]"
              >
                <Mail className="h-4 w-4" />
                <span>START A CONVERSATION</span>
              </a>
            </MagneticWrap>

            <MagneticButton
              onClick={copyEmail}
              cursorLabel={copied ? 'DONE' : 'COPY'}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F4EBDD]/30 bg-[#25191B]/50 px-6 py-3.5 font-mono-label text-xs tracking-[0.14em] text-[#F4EBDD] transition-colors hover:border-[#F4EBDD] hover:bg-[#25191B]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#B78D80]" />
                  <span>COPIED {PROFILE.links.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#B78D80]" />
                  <span>{PROFILE.links.email}</span>
                </>
              )}
            </MagneticButton>
          </div>
        </div>

        {/* Link Row */}
        <div className="grid grid-cols-1 gap-6 border-b border-[#F4EBDD]/14 py-10 sm:grid-cols-3">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="group flex items-center justify-between rounded-2xl border border-[#F4EBDD]/14 bg-[#25191B]/45 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B78D80]"
          >
            <div>
              <div className="font-mono-label text-[10px] tracking-[0.18em] text-[#B78D80] uppercase">
                LINKEDIN
              </div>
              <div className="mt-1 text-sm text-[#F4EBDD]">/in/gautamiprasad-amy</div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#B78D80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="OPEN"
            className="group flex items-center justify-between rounded-2xl border border-[#F4EBDD]/14 bg-[#25191B]/45 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B78D80]"
          >
            <div>
              <div className="font-mono-label text-[10px] tracking-[0.18em] text-[#B78D80] uppercase">
                GITHUB
              </div>
              <div className="mt-1 text-sm text-[#F4EBDD]">@Gautami60</div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[#B78D80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="flex items-center justify-between rounded-2xl border border-[#F4EBDD]/14 bg-[#25191B]/45 px-5 py-4">
            <div>
              <div className="font-mono-label text-[10px] tracking-[0.18em] text-[#B78D80] uppercase">
                BASED IN
              </div>
              <div className="mt-1 text-sm text-[#F4EBDD]">Bhopal, Madhya Pradesh, India</div>
            </div>
            <MagneticButton
              onClick={scrollToTop}
              ariaLabel="Back to top"
              cursorLabel="TOP"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EBDD]/25 text-[#F4EBDD] transition-colors hover:border-[#F4EBDD] hover:bg-[#541322]"
            >
              <ArrowUp className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Closing Identity Footer */}
        <div className="flex flex-col items-start justify-between gap-3 pt-8 font-mono-label text-[10px] tracking-[0.18em] text-[#E5D8CD]/70 uppercase sm:flex-row sm:items-center">
          <span>
            {PROFILE.name} — {PROFILE.positioningLine}
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#B78D80] transition-colors hover:text-[#F4EBDD]"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
