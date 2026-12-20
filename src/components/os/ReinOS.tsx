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

interface AppMeta {
  id: AppWindowId;
  label: string;
  desktopLabel: string;
  windowTitle: string;
  tileBg: string;
  icon: ReactNode;
}

const APPS: AppMeta[] = [
  {
    id: 'about',
    label: 'CV',
    desktopLabel: 'Reinalddy.cv',
    windowTitle: 'Reinalddy · Curriculum Vitae',
    tileBg: 'bg-[#d97742] text-[#181614]',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M5 3.5h7l3 3V16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M7 9.5h6M7 12.5h4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    desktopLabel: 'Projects',
    windowTitle: 'Projects & Systems',
    tileBg: 'bg-[#2a2724] text-[#f4efe6]',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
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
    tileBg: 'bg-[#2a2724] text-[#f4efe6]',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M4 6h12M4 10h12M4 14h8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'lofi',
    label: 'Lo-Fi',
    desktopLabel: 'Lo-Fi Audio',
    windowTitle: 'Lo-Fi Synth & Room Lighting',
    tileBg: 'bg-[#2a2724] text-[#f0a573]',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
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
    tileBg: 'bg-[#2a2724] text-[#f4efe6]',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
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
      className="reinos-scroll flex-1 overflow-y-auto overscroll-contain"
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

  const [clock, setClock] = useState('');
  const [dateLabel, setDateLabel] = useState('');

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

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#151412] text-[#f4efe6]"
      style={{
        backgroundImage: "url('/art/os-wallpaper.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Warm twilight scrim so desktop icons and windows stay legible */}
      <div className="pointer-events-none absolute inset-0 bg-[#141210]/38" />

      {/* ================= TOP BAR ================= */}
      <header className="relative z-10 flex h-9 shrink-0 items-center justify-between border-b border-[#f4efe6]/12 bg-[#181614]/84 px-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tracking-tight text-[#f4efe6]">
            ReinOS
          </span>
          <span className="font-mono-tech hidden text-[11px] text-[#b5aca0] sm:inline">
            Portfolio Workspace
          </span>
        </div>

        <div className="flex items-center gap-3">
          {lofiPlaying && (
            <button
              type="button"
              onClick={() => handleOpenApp('lofi')}
              className="font-mono-tech flex items-center gap-1.5 text-[11px] text-[#e8a87c] hover:text-[#f4efe6]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d97742]" />
              Lo-Fi On
            </button>
          )}
          <span className="font-mono-tech text-[11px] text-[#d7d0c5]">
            {dateLabel} · {clock}
          </span>
          {!isMobileFull && interactive && (
            <button
              type="button"
              onClick={() => setCameraMode('room')}
              className="rounded border border-[#f4efe6]/20 bg-[#24211e] px-2 py-0.5 text-[11px] font-medium text-[#f4efe6] transition-colors hover:border-[#d97742]"
            >
              Exit View
            </button>
          )}
        </div>
      </header>

      {/* ================= WORKSPACE STAGE ================= */}
      <main className="relative z-10 flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-5">
        <AnimatePresence mode="wait">
          {currentApp ? (
            <motion.section
              key={currentApp.id}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              aria-label={currentApp.windowTitle}
              className="flex h-full max-h-[505px] w-full max-w-[980px] flex-col overflow-hidden rounded-lg border border-[#38332e] bg-[#1c1a18] shadow-2xl"
            >
              {/* Window Title Bar */}
              <div className="flex h-10 shrink-0 items-center justify-between border-b border-[#2e2a26] bg-[#171513] px-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#f4efe6]">
                  <span className="text-[#d97742]">{currentApp.icon}</span>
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

              {/* Scrollable Window Body mounted with its own guaranteed wheel listener */}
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
              className="flex h-full w-full items-start justify-between gap-6 p-2 sm:p-4"
            >
              {/* Left: 2-column Desktop App Icons Grid (all 6 fit cleanly above dock) */}
              <div
                className="grid grid-cols-2 gap-3"
                role="navigation"
                aria-label="Desktop shortcuts"
              >
                {APPS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleOpenApp(app.id)}
                    className="group flex w-[96px] flex-col items-center gap-1.5 rounded-lg p-2 text-center transition-colors hover:bg-[#181614]/65"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border border-[#f4efe6]/18 shadow-md transition-transform group-hover:-translate-y-0.5 ${app.tileBg}`}
                    >
                      {app.icon}
                    </span>
                    <span className="rounded bg-[#181614]/75 px-2 py-0.5 text-[11px] font-medium text-[#f4efe6]">
                      {app.desktopLabel}
                    </span>
                  </button>
                ))}

                {/* Direct PDF Download Desktop File */}
                <a
                  href={PROFILE.cvPath}
                  download="cv_reinalddy_software_engineering.pdf"
                  className="group flex w-[96px] flex-col items-center gap-1.5 rounded-lg p-2 text-center transition-colors hover:bg-[#181614]/65"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#f4efe6]/18 bg-[#22201d] text-[#e5dfd5] shadow-md transition-transform group-hover:-translate-y-0.5">
                    <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M10 3.5v9m0 0-3-3m3 3 3-3M4.5 15.5h11"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="rounded bg-[#181614]/75 px-2 py-0.5 text-[11px] font-medium text-[#f4efe6]">
                    CV PDF
                  </span>
                </a>
              </div>

              {/* Right: Clean Desk Status Card */}
              <div className="hidden max-w-[290px] flex-col gap-3 sm:flex">
                <div className="rounded-lg border border-[#f4efe6]/16 bg-[#181614]/82 p-4 backdrop-blur-md">
                  <p className="font-mono-tech text-[11px] text-[#d97742]">
                    JAKARTA · GMT+7
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-[#f4efe6]">
                    {clock || '14:00'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#c7bfb4]">{dateLabel}</p>

                  <div className="mt-4 border-t border-[#f4efe6]/10 pt-3">
                    <p className="text-xs font-semibold text-[#f4efe6]">
                      {PROFILE.name}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#bfb7ac]">
                      Software Engineer · Open{' '}
                      <span className="font-semibold text-[#f4efe6]">
                        Reinalddy.cv
                      </span>{' '}
                      to read my full curriculum vitae.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleOpenApp('about')}
                      className="mt-3 w-full rounded-md bg-[#d97742] px-3 py-2 text-xs font-semibold text-[#181614] transition-colors hover:bg-[#e58854]"
                    >
                      Open Reinalddy.cv
                    </button>
                  </div>
                </div>

                {/* Compact Lo-Fi Widget */}
                <div className="flex items-center justify-between gap-3 rounded-lg border border-[#f4efe6]/14 bg-[#181614]/82 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#a9a095]">
                      Ambient Audio
                    </p>
                    <p className="text-xs font-medium text-[#f4efe6]">
                      {lofiPlaying ? 'Playing Lo-Fi Loop' : 'Audio Paused'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleQuickLofiToggle}
                    className="rounded-md border border-[#3f3a35] bg-[#24211e] px-2.5 py-1 text-[11px] font-medium text-[#f4efe6] transition-colors hover:border-[#d97742]"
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
        <div className="flex items-center gap-1.5 rounded-xl border border-[#f4efe6]/14 bg-[#181614]/86 px-2.5 py-1.5 backdrop-blur-md">
          {APPS.map((app) => {
            const isOpen = openWindows.includes(app.id);
            const isActive = activeWindow === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleOpenApp(app.id)}
                className={`relative flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#d97742] text-[#181614]'
                    : 'text-[#e5dfd5] hover:bg-[#2a2622]'
                }`}
              >
                {app.icon}
                <span className="hidden sm:inline">{app.label}</span>
                {isOpen && !isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#d97742]"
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
