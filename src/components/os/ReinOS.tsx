import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  usePortfolioStore,
  type AppWindowId,
} from '../../store/usePortfolioStore';
import { lofiEngine } from '../../audio/lofiEngine';
import { AboutApp } from './apps/AboutApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { LofiApp } from './apps/LofiApp';
import { ContactApp } from './apps/ContactApp';

interface AppMeta {
  id: AppWindowId;
  label: string;
  windowTitle: string;
  icon: ReactNode;
}

const APPS: AppMeta[] = [
  {
    id: 'about',
    label: 'About',
    windowTitle: 'About Reinalddy',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M4.5 16c.8-2.7 2.8-4 5.5-4s4.7 1.3 5.5 4"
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
    windowTitle: 'Projects & Systems',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 8h14" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: 'experience',
    label: 'Experience',
    windowTitle: 'Experience & Stack',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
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
    windowTitle: 'Tokyo Chill Synth & Room',
    icon: (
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
    windowTitle: 'Contact & Links',
    icon: (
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

interface ReinOSProps {
  interactive?: boolean;
  isMobileFull?: boolean;
}

export function ReinOS({ interactive = true, isMobileFull = false }: ReinOSProps) {
  const openWindows = usePortfolioStore((s) => s.openWindows);
  const activeWindow = usePortfolioStore((s) => s.activeWindow);
  const lofiPlaying = usePortfolioStore((s) => s.lofiPlaying);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const openWindow = usePortfolioStore((s) => s.openWindow);
  const closeWindow = usePortfolioStore((s) => s.closeWindow);
  const setCameraMode = usePortfolioStore((s) => s.setCameraMode);

  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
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

  return (
    <div
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#151412] text-[#f4efe6]"
      style={{
        backgroundImage: "url('/art/os-wallpaper.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle dark scrim so OS chrome and windows stay legible over wallpaper */}
      <div className="pointer-events-none absolute inset-0 bg-[#141210]/45" />

      {/* ================= TOP BAR ================= */}
      <header className="relative z-10 flex h-9 shrink-0 items-center justify-between border-b border-[#f4efe6]/10 bg-[#181614]/82 px-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold tracking-tight text-[#f4efe6]">
            ReinOS
          </span>
          <span className="font-mono-tech hidden text-[11px] text-[#b5aca0] sm:inline">
            東京ワークスペース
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
            {clock}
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
      <main className="relative z-10 flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-5">
        <AnimatePresence mode="wait">
          {currentApp ? (
            <motion.section
              key={currentApp.id}
              initial={{ opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              aria-label={currentApp.windowTitle}
              className="flex h-full max-h-[500px] w-full max-w-[820px] flex-col overflow-hidden rounded-lg border border-[#38332e] bg-[#1c1a18] shadow-2xl"
            >
              {/* Window Title Bar */}
              <div className="flex h-10 shrink-0 items-center justify-between border-b border-[#2e2a26] bg-[#171513] px-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#f4efe6]">
                  <span className="text-[#d97742]">{currentApp.icon}</span>
                  <span>{currentApp.windowTitle}</span>
                </div>

                <div className="flex items-center gap-1.5">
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
              </div>

              {/* Scrollable Window Body */}
              <div className="reinos-scroll flex-1 overflow-y-auto">
                {renderAppContent(currentApp.id)}
              </div>
            </motion.section>
          ) : (
            <motion.div
              key="desktop-idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-lg border border-[#f4efe6]/15 bg-[#181614]/82 px-6 py-5 text-center backdrop-blur-md"
            >
              <p className="text-sm font-semibold text-[#f4efe6]">
                Reinalddy · Software Engineer
              </p>
              <p className="mt-1 text-xs text-[#c7bfb4]">
                Select an application from the dock below to explore.
              </p>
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
