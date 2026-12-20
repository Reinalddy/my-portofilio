import { useEffect } from 'react';
import { TokyoRoomScene } from './components/scene/TokyoRoomScene';
import { RoomHUD } from './components/hud/RoomHUD';
import { ReinOS } from './components/os/ReinOS';
import { usePortfolioStore } from './store/usePortfolioStore';

export function App() {
  const cameraMode = usePortfolioStore((s) => s.cameraMode);
  const mobileView = usePortfolioStore((s) => s.mobileView);
  const setCameraMode = usePortfolioStore((s) => s.setCameraMode);

  // Escape key returns from zoomed camera modes to full room overview
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && cameraMode !== 'room') {
        setCameraMode('room');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cameraMode, setCameraMode]);

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#181614]">
      {/* 3D Interactive Tokyo Chill Room */}
      <div
        className={`h-full w-full ${
          mobileView === 'os' ? 'hidden md:block' : 'block'
        }`}
      >
        <TokyoRoomScene />
      </div>

      {/* Mobile Fullscreen ReinOS Mode (occupies full 100dvh cleanly with no HUD overlap) */}
      {mobileView === 'os' && (
        <div className="fixed inset-0 z-40 md:hidden">
          <ReinOS interactive isMobileFull />
        </div>
      )}

      {/* Room Navigation & Atmosphere HUD */}
      <RoomHUD />
    </div>
  );
}

export default App;
