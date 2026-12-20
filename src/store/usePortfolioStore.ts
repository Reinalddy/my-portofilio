import { create } from 'zustand';

export type CameraMode = 'room' | 'monitor' | 'shelf' | 'bookshelf';
export type LightingMode = 'daylight' | 'sunset' | 'night';
export type AppWindowId = 'about' | 'projects' | 'experience' | 'lofi' | 'contact';

interface PortfolioState {
  cameraMode: CameraMode;
  lightingMode: LightingMode;
  soundEnabled: boolean;
  lofiPlaying: boolean;
  lofiVolume: number;
  openWindows: AppWindowId[];
  activeWindow: AppWindowId | null;
  mobileView: '3d' | 'os';

  setCameraMode: (mode: CameraMode) => void;
  setLightingMode: (mode: LightingMode) => void;
  cycleLightingMode: () => void;
  toggleSound: () => void;
  setLofiPlaying: (playing: boolean) => void;
  setLofiVolume: (volume: number) => void;
  openWindow: (id: AppWindowId) => void;
  closeWindow: (id: AppWindowId) => void;
  focusWindow: (id: AppWindowId) => void;
  setMobileView: (view: '3d' | 'os') => void;
}

const LIGHTING_ORDER: LightingMode[] = ['daylight', 'sunset', 'night'];

export const usePortfolioStore = create<PortfolioState>((set) => ({
  cameraMode: 'room',
  lightingMode: 'daylight',
  soundEnabled: true,
  lofiPlaying: false,
  lofiVolume: 0.35,
  openWindows: ['about'],
  activeWindow: 'about',
  mobileView: '3d',

  setCameraMode: (cameraMode) => set({ cameraMode }),

  setLightingMode: (lightingMode) => set({ lightingMode }),

  cycleLightingMode: () =>
    set((state) => {
      const idx = LIGHTING_ORDER.indexOf(state.lightingMode);
      const next = LIGHTING_ORDER[(idx + 1) % LIGHTING_ORDER.length];
      return { lightingMode: next };
    }),

  toggleSound: () =>
    set((state) => ({
      soundEnabled: !state.soundEnabled,
      lofiPlaying: state.soundEnabled ? false : state.lofiPlaying,
    })),

  setLofiPlaying: (lofiPlaying) =>
    set((state) => ({
      lofiPlaying,
      soundEnabled: lofiPlaying ? true : state.soundEnabled,
    })),

  setLofiVolume: (lofiVolume) => set({ lofiVolume }),

  openWindow: (id) =>
    set((state) => ({
      openWindows: state.openWindows.includes(id)
        ? state.openWindows
        : [...state.openWindows, id],
      activeWindow: id,
    })),

  closeWindow: (id) =>
    set((state) => {
      const remaining = state.openWindows.filter((w) => w !== id);
      return {
        openWindows: remaining,
        activeWindow:
          state.activeWindow === id
            ? remaining[remaining.length - 1] ?? null
            : state.activeWindow,
      };
    }),

  focusWindow: (id) =>
    set((state) => {
      if (!state.openWindows.includes(id)) return state;
      return {
        openWindows: [...state.openWindows.filter((w) => w !== id), id],
        activeWindow: id,
      };
    }),

  setMobileView: (mobileView) => set({ mobileView }),
}));
