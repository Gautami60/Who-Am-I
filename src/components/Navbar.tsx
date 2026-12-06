import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'work', label: 'WORK' },
  { id: 'research', label: 'RESEARCH' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'contact', label: 'CONTACT' },
] as const;

const LIGHT_SECTIONS = new Set(['about', 'tools', 'research', 'exploring']);

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'work', 'tools', 'research', 'journey', 'exploring', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isOnLight = LIGHT_SECTIONS.has(activeId);

  const navLinkActiveId =
    activeId === 'tools' ? 'work' : activeId === 'exploring' ? 'journey' : activeId;

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? isOnLight
              ? 'bg-[#F4EBDD]/90 text-[#211B1B] border-b border-[#211B1B]/12 backdrop-blur-md'
              : 'bg-[#25191B]/85 text-[#F4EBDD] border-b border-[#F4EBDD]/12 backdrop-blur-md'
            : 'bg-transparent text-[#F4EBDD]'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-3 focus-visible:outline-none"
          >
            <span
              className={`font-display text-xl tracking-tight transition-colors ${
                scrolled && isOnLight ? 'text-[#541322]' : 'text-[#F4EBDD]'
              }`}
            >
              Gautami Prasad
            </span>
            <span
              className={`hidden font-mono-label text-[10px] tracking-[0.2em] uppercase sm:inline-block ${
                scrolled && isOnLight ? 'text-[#211B1B]/55' : 'text-[#B78D80]'
              }`}
            >
              / PORTFOLIO
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = navLinkActiveId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative py-1 font-mono-label text-[11px] tracking-[0.18em] transition-opacity ${
                    isActive ? 'opacity-100 font-medium' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: prefersReduced ? 0 : 0.25 }}
                      className={`absolute left-0 right-0 -bottom-0.5 h-px ${
                        scrolled && isOnLight ? 'bg-[#541322]' : 'bg-[#B78D80]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className={`hidden rounded-full border px-3.5 py-1.5 font-mono-label text-[10px] tracking-[0.16em] uppercase transition-colors sm:inline-flex ${
                scrolled && isOnLight
                  ? 'border-[#211B1B]/20 text-[#211B1B] hover:border-[#541322] hover:bg-[#541322] hover:text-[#F4EBDD]'
                  : 'border-[#F4EBDD]/25 text-[#F4EBDD] hover:border-[#F4EBDD] hover:bg-[#F4EBDD] hover:text-[#541322]'
              }`}
            >
              GITHUB ↗
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border md:hidden ${
                scrolled && isOnLight
                  ? 'border-[#211B1B]/20 text-[#211B1B]'
                  : 'border-[#F4EBDD]/25 text-[#F4EBDD]'
              }`}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#25191B] px-6 py-6 text-[#F4EBDD] md:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F4EBDD]/15 pb-4">
              <span className="font-display text-2xl">{PROFILE.shortName}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4EBDD]/25 text-[#F4EBDD]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-3 py-8">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-baseline justify-between border-b border-[#F4EBDD]/10 py-3 text-left"
                >
                  <span className="font-display text-4xl tracking-tight text-[#F4EBDD]">
                    {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                  </span>
                  <span className="font-mono-label text-xs text-[#B78D80]">0{idx + 1}</span>
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[#F4EBDD]/15 pt-4 font-mono-label text-[11px] tracking-[0.16em] text-[#B78D80]">
              <span>{PROFILE.location.toUpperCase()}</span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#F4EBDD] underline underline-offset-4"
              >
                LINKEDIN ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
