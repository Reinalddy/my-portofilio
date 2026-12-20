import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  usePortfolioStore,
  type AppWindowId,
} from '../../store/usePortfolioStore';
import { PROFILE } from '../../data/portfolio';
import { lofiEngine } from '../../audio/lofiEngine';
import { AboutApp } from './apps/AboutApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { LofiApp } from './apps/LofiApp';
import { ContactApp } from './apps/ContactApp';

const WALLPAPERS = [
  {
    name: 'Comet Sky',
    url: '/images/kimi-no-na-wa-3840x2160-27358.jpg',
  },
  {
    name: 'Your Name',
    url: '/images/your-name-couple-3840x2160-25439.jpg',
  },
  {
    name: 'Tokyo Stairs',
    url: '/images/kimi-no-na-wa-5k-3840x2160-14936.jpg',
  },
  {
    name: 'Mitsuha',
    url: '/images/mitsuha-miyamizu-3840x2160-14910.jpg',
  },
  {
    name: 'Taki Lo-Fi',
    url: '/images/taki-tachibana-lofi-3840x2160-14933.jpg',
  },
] as const;

interface AppMeta {
  id: AppWindowId;
  label: string;
  desktopLabel: string;
  windowTitle: string;
  icon: ReactNode;
  dockIcon: ReactNode;
}

const APPS: AppMeta[] = [
  {
    id: 'about',
    label: 'CV',
    desktopLabel: 'Reinalddy.cv',
    windowTitle: 'Reinalddy · Curriculum Vitae',
    // Crafted layered dossier icon (terracotta-amber squircle + cream folded sheet)
    icon: (
      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]"
        style={{
          background: 'linear-gradient(155deg, #f0955b 0%, #c96234 100%)',
        }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 drop-shadow-sm" aria-hidden="true">
          <path
            d="M10 6.5h11.5L27 12v17.5a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-21a2 2 0 0 1 2-2Z"
            fill="#faf6ef"
          />
          <path d="M21.5 6.5V12H27l-5.5-5.5Z" fill="#e6d4be" />
          <rect x="11.5" y="13.5" width="7" height="2.4" rx="1.2" fill="#d97742" />
          <rect x="11.5" y="18.5" width="12" height="2" rx="1" fill="#6b6158" />
          <rect x="11.5" y="22.5" width="10" height="2" rx="1" fill="#9a8f84" />
          <rect x="11.5" y="26.5" width="7.5" height="2" rx="1" fill="#b5aaa0" />
        </svg>
      </div>
    ),
    dockIcon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <path
          d="M5 3.5h7l3 3V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M7 9.5h6M7 12.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    desktopLabel: 'Projects',
    windowTitle: 'Projects & Systems',
    // Layered twilight-blue code folder squircle
    icon: (
      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.35)]"
        style={{
          background: 'linear-gradient(155deg, #4b6cb7 0%, #243866 100%)',
        }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 drop-shadow-sm" aria-hidden="true">
          <path
            d="M6.5 11.5a2.5 2.5 0 0 1 2.5-2.5h5.8l2.4 2.5H27a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5H9a2.5 2.5 0 0 1-2.5-2.5v-15.5Z"
            fill="#93b4f5"
          />
          <rect x="6.5" y="13.5" width="23" height="16" rx="2.5" fill="#e8f0ff" />
          <path
            d="M14.5 19.5 11.8 22l2.7 2.5M21.5 19.5l2.7 2.5-2.7 2.5M19 18.5l-2 7"
            stroke="#2c4478"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    dockIcon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 8h14" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'experience',
    label: 'Experience',
    desktopLabel: 'Experience',
    windowTitle: 'Experience & Stack',
    // Warm slate + brass-gold career ledger squircle
    icon: (
      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)]"
        style={{
          background: 'linear-gradient(155deg, #423c38 0%, #201d1b 100%)',
        }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 drop-shadow-sm" aria-hidden="true">
          <rect x="7" y="12" width="22" height="16.5" rx="3" fill="#e5b869" />
          <path
            d="M13.5 12v-1.8a2.2 2.2 0 0 1 2.2-2.2h4.6a2.2 2.2 0 0 1 2.2 2.2V12"
            stroke="#f5d89e"
            strokeWidth="2.2"
          />
          <path d="M7 18.5h22" stroke="#9e7432" strokeWidth="1.8" />
          <rect x="15.5" y="16.5" width="5" height="4" rx="1" fill="#2b2521" />
        </svg>
      </div>
    ),
    dockIcon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <path d="M4 6h12M4 10h12M4 14h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'lofi',
    label: 'Lo-Fi',
    desktopLabel: 'Lo-Fi Audio',
    windowTitle: 'Lo-Fi Synth & Room Lighting',
    // Miku-teal vinyl disc audio squircle
    icon: (
      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.4)]"
        style={{
          background: 'linear-gradient(155deg, #45d1c7 0%, #1c7c77 100%)',
        }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 drop-shadow-sm" aria-hidden="true">
          <circle cx="18" cy="18" r="11.5" fill="#182224" />
          <circle cx="18" cy="18" r="8.5" stroke="#39c5bb" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="4.8" fill="#f0955b" />
          <circle cx="18" cy="18" r="1.7" fill="#faf6ef" />
        </svg>
      </div>
    ),
    dockIcon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <path
          d="M7 14V6.5l8-1.5V12.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="5.5" cy="14.5" r="1.8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="13.5" cy="13" r="1.8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    desktopLabel: 'Contact',
    windowTitle: 'Contact & Links',
    // Twilight plum/indigo mail envelope squircle
    icon: (
      <div
        className="relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.35)]"
        style={{
          background: 'linear-gradient(155deg, #6e588c 0%, #382a52 100%)',
        }}
      >
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 drop-shadow-sm" aria-hidden="true">
          <rect x="6.5" y="10" width="23" height="16.5" rx="2.8" fill="#faf6ef" />
          <path
            d="M7.5 11.5 18 19.5l10.5-8"
            stroke="#594378"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="19.5" r="2.6" fill="#d97742" />
        </svg>
      </div>
    ),
    dockIcon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="4.5" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M4 6l6 4.5L16 6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function renderAppContent(id: AppWindowId) {
  switch (id) {
    case 'about':
      return <AboutApp />;
    case 'projects':
      return <ProjectsApp />;
    case 'experience':
      return <ExperienceApp />;
    case 'lofi':
      return <LofiApp />;
    case 'contact':
      return <ContactApp />;
  }
}

interface WindowScrollAreaProps {
  interactive: boolean;
  isMobileFull: boolean;
  children: ReactNode;
}

function WindowScrollArea({
  interactive,
  isMobileFull,
  children,
}: WindowScrollAreaProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;

    if (!interactive || isMobileFull) return;

    const handleWheel = (e: globalThis.WheelEvent) => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) return;
      el.scrollTop = Math.max(0, Math.min(maxScroll, el.scrollTop + e.deltaY));
      e.preventDefault();
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, [interactive, isMobileFull]);

  return (
    <div
      ref={scrollRef}
      className="reinos-scroll relative flex-1 overflow-y-auto overscroll-contain"
    >
      {children}
    </div>
  );
}

interface ReinOSProps {
  interactive?: boolean;
  isMobileFull?: boolean;
}

export function ReinOS({ interactive = true, isMobileFull = false }: ReinOSProps) {
  const openWindows = usePortfolioStore((s) => s.openWindows);
  const activeWindow = usePortfolioStore((s) => s.activeWindow);
  const lofiPlaying = usePortfolioStore((s) => s.lofiPlaying);
  const lofiVolume = usePortfolioStore((s) => s.lofiVolume);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const openWindow = usePortfolioStore((s) => s.openWindow);
  const closeWindow = usePortfolioStore((s) => s.closeWindow);
  const setLofiPlaying = usePortfolioStore((s) => s.setLofiPlaying);
  const setCameraMode = usePortfolioStore((s) => s.setCameraMode);
  const setMobileView = usePortfolioStore((s) => s.setMobileView);

  const [clock, setClock] = useState('');
  const [dateLabel, setDateLabel] = useState('');
  const [wallpaperIdx, setWallpaperIdx] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
        })
      );
      setDateLabel(
        now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  const currentApp = APPS.find((a) => a.id === activeWindow) ?? null;
  const currentWallpaper = WALLPAPERS[wallpaperIdx];

  const handleOpenApp = (id: AppWindowId) => {
    if (!interactive) return;
    if (soundEnabled) lofiEngine.playClick();
    openWindow(id);
  };

  const handleQuickLofiToggle = () => {
    if (!interactive) return;
    if (lofiPlaying) {
      lofiEngine.stop();
      setLofiPlaying(false);
    } else {
      lofiEngine.setVolume(lofiVolume);
      lofiEngine.start();
      setLofiPlaying(true);
    }
  };

  const handleCycleWallpaper = () => {
    if (!interactive) return;
    if (soundEnabled) lofiEngine.playClick();
    setWallpaperIdx((i) => (i + 1) % WALLPAPERS.length);
  };

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#12131a] text-[#f4efe6] transition-[background-image] duration-300"
      style={{
        backgroundImage: `url('${currentWallpaper.url}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle twilight vignette so icons & top bar pop without hiding the Kimi no Na wa comet sky */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,13,20,0.42) 0%, rgba(12,13,20,0.16) 45%, rgba(12,13,20,0.48) 100%)',
        }}
      />

      {/* ================= TOP BAR ================= */}
      <header className="relative z-10 flex h-9 shrink-0 items-center justify-between border-b border-white/12 bg-[#14151e]/78 px-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tracking-tight text-[#f4efe6]">
            ReinOS
          </span>
          <span className="font-mono-tech hidden text-[11px] text-[#c7c3d0] sm:inline">
            Portfolio Workspace
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {interactive && (
            <button
              type="button"
              onClick={handleCycleWallpaper}
              className="rounded border border-white/15 bg-white/8 px-2 py-0.5 text-[11px] font-medium text-[#e9e6ef] transition-colors hover:border-[#f0955b] hover:bg-white/14"
              title="Switch Kimi no Na wa wallpaper"
            >
              BG: {currentWallpaper.name}
            </button>
          )}
          {lofiPlaying && (
            <button
              type="button"
              onClick={() => handleOpenApp('lofi')}
              className="font-mono-tech flex items-center gap-1.5 text-[11px] text-[#f0a573] hover:text-[#f4efe6]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d97742]" />
              Lo-Fi On
            </button>
          )}
          <span className="font-mono-tech text-[11px] text-[#e3dfe9]">
            {dateLabel} · {clock}
          </span>
          {isMobileFull ? (
            <button
              type="button"
              onClick={() => {
                setMobileView('3d');
                // Smoothly zoom out from monitor back to full room view
                window.setTimeout(() => {
                  setCameraMode('room');
                }, 40);
              }}
              className="rounded border border-[#d97742]/60 bg-[#2a211b] px-2.5 py-1 text-[11px] font-medium text-[#f4efe6] transition-colors hover:bg-[#d97742] hover:text-[#181614]"
            >
              3D Room
            </button>
          ) : (
            interactive && (
              <button
                type="button"
                onClick={() => setCameraMode('room')}
                className="rounded border border-white/20 bg-[#1e202c] px-2 py-0.5 text-[11px] font-medium text-[#f4efe6] transition-colors hover:border-[#d97742]"
              >
                Exit View
              </button>
            )
          )}
        </div>
      </header>

      {/* ================= WORKSPACE STAGE ================= */}
      <main
        className={`relative z-10 flex flex-1 items-center justify-center overflow-hidden ${
          isMobileFull ? 'p-2.5' : 'p-4 sm:p-5'
        }`}
      >
        <AnimatePresence mode="wait">
          {currentApp ? (
            <motion.section
              key={currentApp.id}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              aria-label={currentApp.windowTitle}
              className={`flex h-full w-full flex-col overflow-hidden rounded-lg border border-[#38332e] bg-[#1c1a18] shadow-2xl ${
                isMobileFull ? 'max-h-full max-w-full' : 'max-h-[505px] max-w-[980px]'
              }`}
            >
              {/* Window Title Bar */}
              <div className="flex h-10 shrink-0 items-center justify-between border-b border-[#2e2a26] bg-[#171513] px-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#f4efe6]">
                  <span className="text-[#d97742]">{currentApp.dockIcon}</span>
                  <span>{currentApp.windowTitle}</span>
                </div>

                <button
                  type="button"
                  aria-label={`Close ${currentApp.windowTitle}`}
                  onClick={() => {
                    if (!interactive) return;
                    if (soundEnabled) lofiEngine.playClick();
                    closeWindow(currentApp.id);
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded text-xs text-[#b5aca0] transition-colors hover:bg-[#2c2824] hover:text-[#f4efe6]"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Window Body */}
              <WindowScrollArea
                interactive={interactive}
                isMobileFull={isMobileFull}
              >
                {renderAppContent(currentApp.id)}
              </WindowScrollArea>
            </motion.section>
          ) : (
            <motion.div
              key="desktop-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className={`flex h-full w-full flex-col items-center justify-start gap-5 overflow-y-auto p-3 sm:flex-row sm:items-start sm:justify-between sm:p-4`}
            >
              {/* Mobile Clock & Quick CTA Header (visible on small screens) */}
              <div className="w-full max-w-[340px] rounded-xl border border-white/16 bg-[#13141f]/78 p-4 text-center shadow-xl backdrop-blur-md sm:hidden">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#f0955b]">
                  Jakarta · {dateLabel}
                </p>
                <p className="mt-0.5 text-3xl font-semibold tracking-tight text-[#faf6ef]">
                  {clock || '14:30'}
                </p>
                <p className="mt-1 text-xs text-[#d3cfdb]">
                  {PROFILE.name} · {PROFILE.title}
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenApp('about')}
                  className="mt-3 min-h-[42px] w-full rounded-lg bg-[#d97742] px-3 py-2 text-xs font-semibold text-[#181614] shadow-md"
                >
                  Open Curriculum Vitae
                </button>
              </div>

              {/* Left / Center: Crafted 3D Squircle Desktop App Icons */}
              <div
                className="grid grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-2 sm:gap-x-3"
                role="navigation"
                aria-label="Desktop shortcuts"
              >
                {APPS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleOpenApp(app.id)}
                    className="group flex w-[98px] flex-col items-center gap-2 rounded-xl p-1.5 text-center transition-colors hover:bg-white/10"
                  >
                    <span className="transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105">
                      {app.icon}
                    </span>
                    <span className="rounded-md bg-[#11121a]/75 px-2.5 py-0.5 text-[11px] font-medium tracking-tight text-[#f7f4ee] shadow-sm backdrop-blur-sm">
                      {app.desktopLabel}
                    </span>
                  </button>
                ))}

                {/* Direct PDF Download Desktop Icon */}
                <a
                  href={PROFILE.cvPath}
                  download="cv_reinalddy_software_engineering.pdf"
                  className="group flex w-[98px] flex-col items-center gap-2 rounded-xl p-1.5 text-center transition-colors hover:bg-white/10"
                >
                  <div
                    className="relative flex h-14 w-14 items-center justify-center rounded-[15px] shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.38)] transition-transform duration-150 group-hover:-translate-y-1 group-hover:scale-105"
                    style={{
                      background: 'linear-gradient(155deg, #d9534f 0%, #8f2424 100%)',
                    }}
                  >
                    <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 drop-shadow-sm" aria-hidden="true">
                      <path
                        d="M10 6.5h11.5L27 12v17.5a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-21a2 2 0 0 1 2-2Z"
                        fill="#faf6ef"
                      />
                      <path d="M21.5 6.5V12H27l-5.5-5.5Z" fill="#e5c7c7" />
                      <rect x="10.5" y="16" width="14" height="6.5" rx="1.5" fill="#c93b37" />
                      <path
                        d="M17.5 24.5v4.5m0 0-2-2m2 2 2-2"
                        stroke="#7a2424"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="rounded-md bg-[#11121a]/75 px-2.5 py-0.5 text-[11px] font-medium tracking-tight text-[#f7f4ee] shadow-sm backdrop-blur-sm">
                    CV PDF
                  </span>
                </a>
              </div>

              {/* Right: Sleek Minimal Desk Widget (leaves Kimi no Na wa comet sky open) */}
              <div className="hidden w-[268px] flex-col gap-3 sm:flex">
                <div className="rounded-xl border border-white/16 bg-[#13141f]/74 p-4 shadow-xl backdrop-blur-md">
                  <div className="flex items-baseline justify-between">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#f0955b]">
                      Jakarta · GMT+7
                    </p>
                    <p className="font-mono-tech text-[10px] text-[#c7c3d0]">
                      {dateLabel}
                    </p>
                  </div>
                  <p className="mt-1 text-4xl font-semibold tracking-tight text-[#faf6ef]">
                    {clock || '14:30'}
                  </p>

                  <div className="mt-3.5 border-t border-white/12 pt-3">
                    <p className="text-xs font-semibold text-[#faf6ef]">
                      {PROFILE.name} · {PROFILE.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#d3cfdb]">
                      Click any desktop app or open my full CV directly below.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenApp('about')}
                      className="mt-3 w-full rounded-lg bg-[#d97742] px-3 py-2 text-xs font-semibold text-[#181614] shadow-md transition-colors hover:bg-[#eb8b56]"
                    >
                      Open Curriculum Vitae
                    </button>
                  </div>
                </div>

                {/* Compact Ambient Audio Card */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/14 bg-[#13141f]/74 px-4 py-2.5 shadow-lg backdrop-blur-md">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#b6b1c2]">
                      Ambient Lo-Fi
                    </p>
                    <p className="text-xs font-medium text-[#faf6ef]">
                      {lofiPlaying ? 'Playing Rhodes Loop' : 'Audio Paused'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleQuickLofiToggle}
                    className="rounded-md border border-white/18 bg-white/8 px-3 py-1 text-[11px] font-medium text-[#faf6ef] transition-colors hover:border-[#f0955b]"
                  >
                    {lofiPlaying ? 'Pause' : 'Play'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* ================= BOTTOM DOCK ================= */}
      <nav
        aria-label="ReinOS applications"
        className="relative z-10 flex shrink-0 justify-center pb-3 pt-1"
      >
        <div className="flex items-center gap-1.5 rounded-xl border border-white/14 bg-[#14151e]/82 px-2.5 py-1.5 shadow-xl backdrop-blur-md">
          {APPS.map((app) => {
            const isOpen = openWindows.includes(app.id);
            const isActive = activeWindow === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleOpenApp(app.id)}
                className={`relative flex min-h-[38px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#d97742] text-[#181614]'
                    : 'text-[#ede9f2] hover:bg-white/10'
                }`}
              >
                {app.dockIcon}
                <span className="hidden sm:inline">{app.label}</span>
                {isOpen && !isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#f0955b]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
