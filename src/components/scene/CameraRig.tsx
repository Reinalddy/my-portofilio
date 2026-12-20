import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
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
    pos: [1.55, 1.32, 1.95],
    target: [1.85, 1.24, -0.68],
  },
};

// Safe interior bounds inside the 3D room (walls at x = ±3.13, back wall z = -0.93, ceiling y = 3.45)
const CAM_BOUNDS = {
  minX: -2.55,
  maxX: 2.55,
  minY: 0.55,
  maxY: 2.8,
  minZ: 0.4,
  maxZ: 5.2,
};

const TARGET_BOUNDS = {
  minX: -1.85,
  maxX: 2.15,
  minY: 0.45,
  maxY: 2.35,
  minZ: -0.85,
  maxZ: 0.35,
};

function clampRoomBounds(
  camera: THREE.Camera,
  target: THREE.Vector3,
  isMonitor: boolean
) {
  if (isMonitor) return;
  camera.position.x = THREE.MathUtils.clamp(
    camera.position.x,
    CAM_BOUNDS.minX,
    CAM_BOUNDS.maxX
  );
  camera.position.y = THREE.MathUtils.clamp(
    camera.position.y,
    CAM_BOUNDS.minY,
    CAM_BOUNDS.maxY
  );
  camera.position.z = THREE.MathUtils.clamp(
    camera.position.z,
    CAM_BOUNDS.minZ,
    CAM_BOUNDS.maxZ
  );

  target.x = THREE.MathUtils.clamp(target.x, TARGET_BOUNDS.minX, TARGET_BOUNDS.maxX);
  target.y = THREE.MathUtils.clamp(target.y, TARGET_BOUNDS.minY, TARGET_BOUNDS.maxY);
  target.z = THREE.MathUtils.clamp(target.z, TARGET_BOUNDS.minZ, TARGET_BOUNDS.maxZ);
}

export function CameraRig() {
  const cameraMode = usePortfolioStore((s) => s.cameraMode);
  const { camera, size } = useThree();

  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const isTransitioning = useRef(true);
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    isTransitioning.current = true;
  }, [cameraMode]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (!isTransitioning.current) {
      controls.update();
      clampRoomBounds(camera, controls.target, cameraMode === 'monitor');
      return;
    }

    const preset = CAMERA_PRESETS[cameraMode];
    const damp = 1 - Math.exp(-5.4 * Math.min(delta, 0.05));

    const aspect = size.width / Math.max(1, size.height);
    const isPortrait = aspect < 1;

    let posX = preset.pos[0];
    let posY = preset.pos[1];
    let posZ = preset.pos[2];
    let targetX = preset.target[0];
    let targetY = preset.target[1];
    const targetZ = preset.target[2];

    if (isPortrait) {
      const portraitFactor = Math.min(1, Math.max(0, 1 - aspect));
      if (cameraMode === 'room') {
        posX = -0.18;
        targetX = -0.18;
        posY = 1.46;
        targetY = 1.24;
        posZ = Math.min(CAM_BOUNDS.maxZ, preset.pos[2] + portraitFactor * 2.6);
      } else if (cameraMode === 'monitor') {
        posZ = 0.65;
      } else if (cameraMode === 'shelf') {
        posX = -0.25;
        targetX = -0.25;
        posZ = preset.pos[2] + portraitFactor * 2.0;
      } else if (cameraMode === 'bookshelf') {
        posX = 1.85;
        targetX = 1.85;
        posZ = preset.pos[2] + portraitFactor * 1.4;
      }
    }

    desiredPos.current.set(posX, posY, posZ);
    desiredTarget.current.set(targetX, targetY, targetZ);

    camera.position.lerp(desiredPos.current, damp);
    controls.target.lerp(desiredTarget.current, damp);
    controls.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.015 &&
      controls.target.distanceTo(desiredTarget.current) < 0.015
    ) {
      camera.position.copy(desiredPos.current);
      controls.target.copy(desiredTarget.current);
      controls.update();
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={cameraMode !== 'monitor'}
      enableDamping
      dampingFactor={0.08}
      enablePan
      screenSpacePanning
      panSpeed={0.85}
      rotateSpeed={0.5}
      zoomSpeed={0.75}
      minDistance={1.0}
      maxDistance={5.0}
      minAzimuthAngle={-Math.PI / 5}
      maxAzimuthAngle={Math.PI / 5}
      minPolarAngle={Math.PI / 3.4}
      maxPolarAngle={Math.PI / 1.92}
      mouseButtons={{
        LEFT: THREE.MOUSE.PAN,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.ROTATE,
      }}
      touches={{
        ONE: THREE.TOUCH.PAN,
        TWO: THREE.TOUCH.DOLLY_ROTATE,
      }}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}
