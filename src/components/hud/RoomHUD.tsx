import {
  usePortfolioStore,
  type CameraMode,
  type LightingMode,
} from '../../store/usePortfolioStore';
import { lofiEngine } from '../../audio/lofiEngine';

const CAMERA_BUTTONS: Array<{ id: CameraMode; label: string; mobileLabel: string }> = [
  { id: 'room', label: 'Room', mobileLabel: 'Room' },
  { id: 'monitor', label: 'Monitor', mobileLabel: 'ReinOS' },
  { id: 'shelf', label: 'Anime Shelf', mobileLabel: 'Shelf' },
  { id: 'bookshelf', label: 'Manga Corner', mobileLabel: 'Manga' },
];

const LIGHTING_LABEL: Record<LightingMode, string> = {
  daylight: 'Daylight',
  sunset: 'Sunset',
  night: 'Night',
};

export function RoomHUD() {
  const cameraMode = usePortfolioStore((s) => s.cameraMode);
  const lightingMode = usePortfolioStore((s) => s.lightingMode);
  const lofiPlaying = usePortfolioStore((s) => s.lofiPlaying);
  const lofiVolume = usePortfolioStore((s) => s.lofiVolume);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const mobileView = usePortfolioStore((s) => s.mobileView);

  const setCameraMode = usePortfolioStore((s) => s.setCameraMode);
  const cycleLightingMode = usePortfolioStore((s) => s.cycleLightingMode);
  const setLofiPlaying = usePortfolioStore((s) => s.setLofiPlaying);
  const setMobileView = usePortfolioStore((s) => s.setMobileView);

  const handleCameraSwitch = (mode: CameraMode) => {
    if (soundEnabled) lofiEngine.playClick();
    setCameraMode(mode);
    if (mode === 'monitor' && window.innerWidth < 768) {
      window.setTimeout(() => {
        if (usePortfolioStore.getState().cameraMode === 'monitor') {
          setMobileView('os');
        }
      }, 650);
    }
  };

  const handleToggleLofi = () => {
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
      className={`pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-3 sm:p-6 ${
        mobileView === 'os' ? 'hidden md:flex' : 'flex'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-2">
        <div className="pointer-events-auto rounded-lg border border-[#f4efe6]/12 bg-[#181614]/84 px-3 py-2 text-[#f4efe6] backdrop-blur-md">
          <p className="text-sm font-semibold tracking-tight text-[#f4efe6]">
            Reinalddy
          </p>
          <p className="font-mono-tech text-[11px] text-[#c7bfb4]">
            Software Engineer
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCameraSwitch('monitor')}
            className="min-h-[44px] rounded-lg bg-[#d97742] px-3.5 py-2 text-xs font-semibold text-[#181614] shadow-md transition-colors hover:bg-[#eb8b56] md:hidden"
          >
            Open ReinOS
          </button>

          {cameraMode === 'monitor' && (
            <button
              type="button"
              onClick={() => handleCameraSwitch('room')}
              className="hidden min-h-[40px] rounded-lg border border-[#f4efe6]/18 bg-[#181614]/88 px-3.5 py-2 text-xs font-medium text-[#f4efe6] backdrop-blur-md transition-colors hover:border-[#d97742] md:inline-flex md:items-center"
            >
              Back to Room (Esc)
            </button>
          )}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-col items-center gap-2 pb-1 sm:flex-row sm:flex-wrap sm:justify-center">
        {/* Camera Presets */}
        <div
          role="group"
          aria-label="Camera views"
          className="pointer-events-auto flex max-w-full items-center gap-1 rounded-xl border border-[#f4efe6]/14 bg-[#181614]/86 p-1 backdrop-blur-md"
        >
          {CAMERA_BUTTONS.map((btn) => {
            const active = cameraMode === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleCameraSwitch(btn.id)}
                className={`min-h-[40px] rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs ${
                  active
                    ? 'bg-[#d97742] text-[#181614]'
                    : 'text-[#e5dfd5] hover:bg-[#2a2622]'
                }`}
              >
                <span className="sm:hidden">{btn.mobileLabel}</span>
                <span className="hidden sm:inline">{btn.label}</span>
              </button>
            );
          })}
        </div>

        {/* Lighting & Lo-Fi Controls */}
        <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-[#f4efe6]/14 bg-[#181614]/86 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) lofiEngine.playClick();
              cycleLightingMode();
            }}
            className="min-h-[40px] rounded-lg px-3 py-1.5 text-[11px] font-medium text-[#e5dfd5] transition-colors hover:bg-[#2a2622] sm:text-xs"
            title="Switch room lighting"
          >
            Light: {LIGHTING_LABEL[lightingMode]}
          </button>

          <button
            type="button"
            onClick={handleToggleLofi}
            className={`min-h-[40px] rounded-lg px-3 py-1.5 text-[11px] font-medium transition-colors sm:text-xs ${
              lofiPlaying
                ? 'bg-[#2e241d] text-[#f0a573]'
                : 'text-[#e5dfd5] hover:bg-[#2a2622]'
            }`}
          >
            {lofiPlaying ? 'Lo-Fi: On' : 'Lo-Fi: Off'}
          </button>
        </div>
      </div>
    </div>
  );
}
