import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { ProjectItem, VerifiedProjectMedia } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
  interactive3D?: boolean;
}

const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];

export function ProjectVisual({
  project,
  compact = false,
  interactive3D = true,
}: ProjectVisualProps) {
  const prefersReduced = useReducedMotion();
  const [discoveredScreenshot, setDiscoveredScreenshot] = useState<VerifiedProjectMedia | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 24 });

  // Probe public/media/projects/<screenshotSlug>.(png|jpg|jpeg|webp)
  useEffect(() => {
    let active = true;
    setDiscoveredScreenshot(null);
    setActiveMediaIndex(0);

    (async () => {
      for (const ext of IMAGE_EXTENSIONS) {
        const path = `/media/projects/${project.screenshotSlug}.${ext}`;
        const img = new Image();
        const ok = await new Promise<boolean>((resolve) => {
          img.onload = () => resolve(img.naturalWidth > 0);
          img.onerror = () => resolve(false);
          img.src = path;
        });
        if (ok && active) {
          setDiscoveredScreenshot({
            src: path,
            label: 'Interface Screenshot',
            caption: `${project.title} — genuine interface capture`,
          });
          return;
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [project.screenshotSlug, project.title]);

  const mediaGallery: VerifiedProjectMedia[] = [
    ...(discoveredScreenshot ? [discoveredScreenshot] : []),
    ...(project.verifiedMedia ?? []),
  ];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !interactive3D || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-ny * 5);
    tiltY.set(nx * 6);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  // Total view modes: verified image gallery items + interactive architectural schematic
  const showImageView = mediaGallery.length > 0 && activeMediaIndex < mediaGallery.length;
  const activeMedia = showImageView ? mediaGallery[activeMediaIndex] : null;

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced || !interactive3D
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="relative overflow-hidden rounded-2xl border border-[#F4EBDD]/18 bg-[#25191B] p-4 shadow-[0_18px_46px_rgba(0,0,0,0.28)] transition-colors duration-300 hover:border-[#B78D80]/45 sm:p-5"
      >
        {/* Browser / Studio Window Top Bar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#F4EBDD]/12 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#B78D80]/70" />
              <span className="h-2 w-2 rounded-full bg-[#F4EBDD]/28" />
              <span className="h-2 w-2 rounded-full bg-[#F4EBDD]/15" />
            </div>
            <span className="font-mono-label text-[10px] tracking-[0.14em] text-[#B78D80]">
              {project.links.demo
                ? project.links.demo.replace(/^https?:\/\//, '')
                : `${project.index} // ${project.screenshotSlug}`}
            </span>
          </div>

          {mediaGallery.length > 0 && (
            <div
              className="flex items-center gap-1 rounded-full border border-[#F4EBDD]/14 bg-[#181012] p-0.5"
              onClick={(e) => e.stopPropagation()}
            >
              {mediaGallery.map((m, idx) => (
                <button
                  key={m.src}
                  type="button"
                  onClick={() => setActiveMediaIndex(idx)}
                  className={`rounded-full px-2.5 py-0.5 font-mono-label text-[9px] tracking-[0.12em] uppercase transition-colors ${
                    activeMediaIndex === idx
                      ? 'bg-[#F4EBDD] text-[#541322]'
                      : 'text-[#E5D8CD]/75 hover:text-[#F4EBDD]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setActiveMediaIndex(mediaGallery.length)}
                className={`rounded-full px-2.5 py-0.5 font-mono-label text-[9px] tracking-[0.12em] uppercase transition-colors ${
                  activeMediaIndex === mediaGallery.length
                    ? 'bg-[#F4EBDD] text-[#541322]'
                    : 'text-[#E5D8CD]/75 hover:text-[#F4EBDD]'
                }`}
              >
                SCHEMATIC
              </button>
            </div>
          )}
        </div>

        {/* Either render genuine uploaded screenshot / verified repo diagram, or interactive schematic */}
        {activeMedia ? (
          <div className="overflow-hidden rounded-xl border border-[#F4EBDD]/12 bg-[#140D0F]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4EBDD]/95">
              <img
                src={activeMedia.src}
                alt={activeMedia.caption}
                loading="lazy"
                className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#F4EBDD]/10 bg-[#1B1214] px-3.5 py-2 font-mono-label text-[10px] text-[#E5D8CD]/80">
              <span>{activeMedia.caption}</span>
              <span className="text-[#B78D80]">VERIFIED ASSET</span>
            </div>
          </div>
        ) : (
          <SchematicBody project={project} compact={compact} />
        )}
      </motion.div>
    </div>
  );
}

function SchematicBody({ project, compact }: { project: ProjectItem; compact: boolean }) {
  switch (project.visualKind) {
    case 'chakshu':
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="rounded-xl border border-[#F4EBDD]/10 bg-[#541322]/45 p-3.5 sm:col-span-7">
            <div className="flex items-center justify-between font-mono-label text-[9px] tracking-[0.18em] text-[#E5D8CD]/75 uppercase">
              <span>NORTH INDIAN OCEAN</span>
              <span>SIH 2026 PS 26070</span>
            </div>
            <svg viewBox="0 0 260 120" className="mt-3 h-28 w-full" aria-hidden="true">
              <defs>
                <radialGradient id="cycloneGlow" cx="55%" cy="52%" r="45%">
                  <stop offset="0%" stopColor="#B78D80" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#541322" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="145" cy="60" r="50" fill="url(#cycloneGlow)" />
              <circle
                cx="145"
                cy="60"
                r="36"
                fill="none"
                stroke="#F4EBDD"
                strokeOpacity="0.22"
                strokeDasharray="3 4"
              />
              <circle cx="145" cy="60" r="20" fill="none" stroke="#B78D80" strokeOpacity="0.7" />
              <circle cx="145" cy="60" r="4" fill="#F4EBDD" />
              <path
                d="M24 98 C 68 88, 108 74, 145 60 C 174 49, 206 34, 236 22"
                fill="none"
                stroke="#F4EBDD"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <circle cx="24" cy="98" r="2.5" fill="#B78D80" />
              <circle cx="96" cy="78" r="2.5" fill="#B78D80" />
              <circle cx="236" cy="22" r="2.5" fill="#F4EBDD" opacity="0.6" />
            </svg>
            <div className="mt-2 flex items-center justify-between font-mono-label text-[9px] text-[#E5D8CD]/70">
              <span>11 CYCLONE SYSTEMS</span>
              <span>365 CASES INDEXED</span>
            </div>
          </div>

          {!compact && (
            <div className="flex flex-col justify-between gap-2.5 sm:col-span-5">
              <div className="rounded-xl border border-[#F4EBDD]/10 bg-[#1B1214]/75 p-3">
                <p className="font-mono-label text-[9px] tracking-[0.16em] text-[#B78D80] uppercase">
                  ROLE PROFILES
                </p>
                <p className="mt-1 text-xs text-[#F4EBDD]/90">
                  Duty Forecaster • Scientist • Admin
                </p>
              </div>
              <div className="rounded-xl border border-[#F4EBDD]/10 bg-[#1B1214]/75 p-3">
                <p className="font-mono-label text-[9px] tracking-[0.16em] text-[#B78D80] uppercase">
                  SYNC &amp; SCOPE
                </p>
                <p className="mt-1 text-xs text-[#E5D8CD]/80">
                  Supabase HA replication &amp; IMD advisory support
                </p>
              </div>
            </div>
          )}
        </div>
      );

    case 'anritya':
      return (
        <div>
          <div className="mb-3 flex items-center justify-between font-mono-label text-[10px] tracking-[0.16em] text-[#B78D80] uppercase">
            <span>CALIBRATION &amp; BUST EVALUATION</span>
            <span>SIH 2026</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {(project.metrics ?? []).map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-[#F4EBDD]/10 bg-[#541322]/35 p-3"
              >
                <div className="font-mono-label text-[9px] tracking-[0.18em] text-[#B78D80] uppercase">
                  {m.label}
                </div>
                <div className="mt-1 font-display text-2xl leading-none text-[#F4EBDD]">
                  {m.value}
                </div>
                <div className="mt-1 text-[11px] leading-tight text-[#E5D8CD]/70">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'reverse':
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#F4EBDD]/10 bg-[#181012] p-3.5 font-mono-label text-[11px] leading-relaxed text-[#E5D8CD]/85">
            <div className="mb-1.5 text-[9px] tracking-[0.18em] text-[#B78D80] uppercase">
              DISASSEMBLY ARTIFACT (pdfj / agj)
            </div>
            <div>0x00401130  push rbp</div>
            <div>0x00401131  mov  rbp, rsp</div>
            <div className="text-[#B78D80]">0x00401138  call sym.verify_hdr</div>
            <div>0x0040113d  test eax, eax</div>
            <div>0x0040113f  jne  0x00401164</div>
          </div>

          <div className="rounded-xl border border-[#F4EBDD]/10 bg-[#541322]/40 p-3.5">
            <div className="mb-1.5 font-mono-label text-[9px] tracking-[0.18em] text-[#B78D80] uppercase">
              STRUCTURED EXPLANATION
            </div>
            <p className="text-xs leading-relaxed text-[#F4EBDD]/90">
              Establishes stack frame, delegates header validation to{' '}
              <code className="text-[#B78D80]">verify_hdr</code>, and branches on non-zero return.
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono-label text-[9px] text-[#E5D8CD]/75">
              <span className="rounded border border-[#F4EBDD]/15 px-2 py-0.5">/upload/</span>
              <span className="rounded border border-[#F4EBDD]/15 px-2 py-0.5">/functions/</span>
              <span className="rounded border border-[#F4EBDD]/15 px-2 py-0.5">/explain/</span>
            </div>
          </div>
        </div>
      );

    case 'nijakavach':
      return (
        <div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {['01 DISCOVER', '02 REVIEW', '03 AUTHORISE', '04 SUBMIT', '05 TRACK', '06 VERIFY'].map(
              (stage) => (
                <div
                  key={stage}
                  className="rounded-xl border border-[#F4EBDD]/12 bg-[#541322]/35 px-3 py-2.5 font-mono-label text-[10px] tracking-[0.12em] text-[#F4EBDD]"
                >
                  {stage}
                </div>
              )
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F4EBDD]/10 bg-[#181012] px-3.5 py-2.5 font-mono-label text-[10px] text-[#E5D8CD]/80">
            <span>12 SERVICE APPS • 9 PACKAGES</span>
            <span className="text-[#B78D80]">AES-256-GCM • SHA-256 AUDIT</span>
          </div>
        </div>
      );

    case 'ats':
      return (
        <div className="rounded-xl border border-[#F4EBDD]/12 bg-[#1A1113] p-4">
          <div className="flex items-center justify-between font-mono-label text-[9px] tracking-[0.16em] text-[#B78D80] uppercase">
            <span>PHASED SERVICE STATUS</span>
            <span>3-TIER STACK</span>
          </div>
          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-center justify-between rounded-lg bg-[#541322]/40 px-3 py-1.5">
              <span className="text-[#F4EBDD]">Phase 1 • Auth, Consent, S3, APIs</span>
              <span className="font-mono-label text-[10px] text-[#B78D80]">DONE</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#25191B] px-3 py-1.5">
              <span className="text-[#E5D8CD]/85">Phase 2 • Scoring &amp; Persistence</span>
              <span className="font-mono-label text-[10px] text-[#E5D8CD]/65">PARTIAL</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#25191B] px-3 py-1.5">
              <span className="text-[#E5D8CD]/70">Phase 3 • GitHub Score &amp; Badges</span>
              <span className="font-mono-label text-[10px] text-[#E5D8CD]/50">PLANNED</span>
            </div>
          </div>
        </div>
      );

    case 'fitcheck':
      return (
        <div className="rounded-xl border border-[#F4EBDD]/12 bg-[#1A1113] p-4">
          <div className="flex items-center justify-between font-mono-label text-[9px] tracking-[0.16em] text-[#B78D80] uppercase">
            <span>MINOR PROJECT PROTOTYPE</span>
            <span>IDM-VTON</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono-label text-[10px]">
            <div className="rounded-lg border border-[#F4EBDD]/10 bg-[#25191B] p-2.5 text-[#E5D8CD]">
              USER PHOTO
            </div>
            <div className="rounded-lg border border-[#B78D80]/35 bg-[#541322]/45 p-2.5 text-[#F4EBDD]">
              GRADIO / VTON
            </div>
            <div className="rounded-lg border border-[#F4EBDD]/10 bg-[#25191B] p-2.5 text-[#E5D8CD]">
              PREVIEW + FIT
            </div>
          </div>
        </div>
      );

    case 'crack':
      return (
        <div className="rounded-xl border border-[#F4EBDD]/12 bg-[#1A1113] p-4">
          <div className="flex items-center justify-between font-mono-label text-[9px] tracking-[0.16em] text-[#B78D80] uppercase">
            <span>CNN PIPELINE</span>
            <span>UNPUBLISHED STUDY</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-1.5 text-center font-mono-label text-[9px] text-[#E5D8CD]/85">
            {['PREPROCESS', 'AUGMENT', 'CNN TRAIN', 'EVALUATE'].map((step) => (
              <div key={step} className="rounded-md border border-[#F4EBDD]/10 bg-[#25191B] px-1 py-2">
                {step}
              </div>
            ))}
          </div>
        </div>
      );
  }
}
