import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore, type CameraMode } from '../../store/usePortfolioStore';

const CAMERA_PRESETS: Record<
  CameraMode,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  room: {
    pos: [0.08, 1.48, 3.62],
    target: [0.1, 1.18, -0.45],
  },
  monitor: {
    pos: [-0.36, 1.155, 0.42],
    target: [-0.36, 1.155, -0.5],
  },
  shelf: {
    pos: [0.05, 1.66, 1.38],
    target: [0.02, 1.62, -0.82],
  },
  bookshelf: {
    pos: [1.52, 1.35, 1.75],
    target: [1.85, 1.24, -0.68],
  },
};

export function CameraRig() {
  const cameraMode = usePortfolioStore((s) => s.cameraMode);
  const { camera, pointer } = useThree();
  const currentTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.room.target));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    const preset = CAMERA_PRESETS[cameraMode];
    const damp = 1 - Math.exp(-4.8 * Math.min(delta, 0.05));

    // Gentle parallax only when browsing the room, locked steady in monitor mode
    const parallaxX = cameraMode === 'monitor' ? 0 : pointer.x * 0.14;
    const parallaxY = cameraMode === 'monitor' ? 0 : pointer.y * 0.07;

    desiredPos.current.set(
      preset.pos[0] + parallaxX,
      preset.pos[1] + parallaxY,
      preset.pos[2]
    );
    desiredTarget.current.set(preset.target[0], preset.target[1], preset.target[2]);

    camera.position.lerp(desiredPos.current, damp);
    currentTarget.current.lerp(desiredTarget.current, damp);
    camera.lookAt(currentTarget.current);
  });

  return null;
}
