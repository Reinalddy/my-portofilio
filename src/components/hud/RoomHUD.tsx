import {
  usePortfolioStore,
  type CameraMode,
  type LightingMode,
} from '../../store/usePortfolioStore';
import { lofiEngine } from '../../audio/lofiEngine';

const CAMERA_BUTTONS: Array<{ id: CameraMode; label: string }> = [
  { id: 'room', label: 'Room' },
  { id: 'monitor', label: 'Monitor' },
  { id: 'shelf', label: 'Anime Shelf' },
  { id: 'bookshelf', label: 'Manga Corner' },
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

  const isLightBackdrop = lightingMode === 'daylight' && cameraMode === 'room';

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-3">
        <div
          className={`pointer-events-auto rounded-lg px-3.5 py-2 transition-colors ${
            isLightBackdrop
              ? 'bg-[#181614]/82 text-[#f4efe6]'
              : 'bg-[#181614]/86 text-[#f4efe6]'
          } border border-[#f4efe6]/12 backdrop-blur-md`}
        >
          <p className="text-sm font-semibold tracking-tight text-[#f4efe6]">
            Reinalddy
          </p>
          <p className="font-mono-tech text-[11px] text-[#c7bfb4]">
            Software Engineer · Tokyo Desk
          </p>
        </div>

        {/* Mobile Quick Switch between 3D Room & Fullscreen ReinOS */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileView(mobileView === '3d' ? 'os' : '3d')}
            className="min-h-[44px] rounded-lg border border-[#f4efe6]/16 bg-[#181614]/86 px-3.5 py-2 text-xs font-semibold text-[#f4efe6] backdrop-blur-md transition-colors hover:border-[#d97742] md:hidden"
          >
            {mobileView === '3d' ? 'Open ReinOS' : 'View 3D Room'}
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

      {/* Bottom Controls (visible in 3D view) */}
      {mobileView === '3d' && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {/* Camera Presets */}
          <div
            role="group"
            aria-label="Camera views"
            className="pointer-events-auto flex flex-wrap items-center gap-1 rounded-xl border border-[#f4efe6]/14 bg-[#181614]/86 p-1.5 backdrop-blur-md"
          >
            {CAMERA_BUTTONS.map((btn) => {
              const active = cameraMode === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleCameraSwitch(btn.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#d97742] text-[#181614]'
                      : 'text-[#e5dfd5] hover:bg-[#2a2622]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Lighting & Lo-Fi Controls */}
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-xl border border-[#f4efe6]/14 bg-[#181614]/86 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) lofiEngine.playClick();
                cycleLightingMode();
              }}
              className="min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium text-[#e5dfd5] transition-colors hover:bg-[#2a2622]"
              title="Switch room lighting"
            >
              Light: {LIGHTING_LABEL[lightingMode]}
            </button>

            <button
              type="button"
              onClick={handleToggleLofi}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                lofiPlaying
                  ? 'bg-[#2e241d] text-[#f0a573]'
                  : 'text-[#e5dfd5] hover:bg-[#2a2622]'
              }`}
            >
              {lofiPlaying ? 'Lo-Fi: On' : 'Lo-Fi: Off'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
