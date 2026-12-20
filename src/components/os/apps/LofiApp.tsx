import { usePortfolioStore, type LightingMode } from '../../../store/usePortfolioStore';
import { lofiEngine } from '../../../audio/lofiEngine';

const LIGHTING_OPTIONS: Array<{ id: LightingMode; label: string; desc: string }> = [
  { id: 'daylight', label: 'Tokyo Daylight', desc: 'Warm afternoon window sun' },
  { id: 'sunset', label: 'Golden Hour', desc: 'Low amber twilight & desk glow' },
  { id: 'night', label: 'Lo-Fi Night', desc: 'LED strip, light bar & neon wave' },
];

export function LofiApp() {
  const lofiPlaying = usePortfolioStore((s) => s.lofiPlaying);
  const lofiVolume = usePortfolioStore((s) => s.lofiVolume);
  const lightingMode = usePortfolioStore((s) => s.lightingMode);
  const setLofiPlaying = usePortfolioStore((s) => s.setLofiPlaying);
  const setLofiVolume = usePortfolioStore((s) => s.setLofiVolume);
  const setLightingMode = usePortfolioStore((s) => s.setLightingMode);

  const handleTogglePlay = () => {
    if (lofiPlaying) {
      lofiEngine.stop();
      setLofiPlaying(false);
    } else {
      lofiEngine.setVolume(lofiVolume);
      lofiEngine.start();
      setLofiPlaying(true);
    }
  };

  const handleVolumeChange = (val: number) => {
    setLofiVolume(val);
    lofiEngine.setVolume(val);
  };

  return (
    <div className="space-y-5 p-5 text-[#f4efe6]">
      {/* Synth Audio Deck */}
      <div className="rounded-md border border-[#2f2b27] bg-[#161513] p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#d97742]">
              Web Audio Synth
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-[#f4efe6]">
              Shimokitazawa Rain & Rhodes
            </h2>
            <p className="text-xs text-[#a9a095]">
              Fmaj7 · Em7 · Dm9 · Cmaj9 loop with soft rain ambience
            </p>
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="min-h-[40px] min-w-[92px] rounded-md bg-[#d97742] px-4 py-2 text-xs font-semibold text-[#181614] transition-colors hover:bg-[#e58854]"
          >
            {lofiPlaying ? 'Pause' : 'Play'}
          </button>
        </div>

        {/* Volume control */}
        <div className="mt-4 flex items-center gap-3">
          <label htmlFor="lofi-volume" className="font-mono-tech text-xs text-[#b5aca0]">
            Volume
          </label>
          <input
            id="lofi-volume"
            type="range"
            min={0}
            max={0.8}
            step={0.02}
            value={lofiVolume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            className="h-1.5 flex-1 accent-[#d97742]"
          />
          <span className="font-mono-tech w-10 text-right text-xs text-[#c7bfb4]">
            {Math.round((lofiVolume / 0.8) * 100)}%
          </span>
        </div>
      </div>

      {/* Room Lighting Sync */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#a9a095]">
          Room Atmosphere
        </h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {LIGHTING_OPTIONS.map((opt) => {
            const active = lightingMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLightingMode(opt.id)}
                className={`rounded-md border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#d97742] bg-[#261f1a]'
                    : 'border-[#2f2b27] bg-[#161513] hover:border-[#4a433c]'
                }`}
              >
                <p className="text-xs font-semibold text-[#f4efe6]">{opt.label}</p>
                <p className="mt-1 text-[11px] text-[#a9a095]">{opt.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
