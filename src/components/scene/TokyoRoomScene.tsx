import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { RoomArchitecture } from './RoomArchitecture';
import { DeskSetup } from './DeskSetup';
import { RoomDecor } from './RoomDecor';
import { CameraRig } from './CameraRig';

function LightingRig() {
  const lightingMode = usePortfolioStore((s) => s.lightingMode);

  if (lightingMode === 'night') {
    return (
      <>
        <color attach="background" args={['#141312']} />
        <ambientLight intensity={0.28} color="#9aa8c7" />
        <hemisphereLight args={['#3b4259', '#1e1916', 0.45]} />
        {/* Soft moonlit fill from right window */}
        <directionalLight
          position={[4.2, 3.2, 2.2]}
          intensity={0.42}
          color="#8faad6"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
        />
      </>
    );
  }

  if (lightingMode === 'sunset') {
    return (
      <>
        <color attach="background" args={['#2b211c']} />
        <ambientLight intensity={0.55} color="#ffd7b8" />
        <hemisphereLight args={['#ffc491', '#6e4e3a', 0.65]} />
        {/* Low-angle Tokyo golden hour sun from right */}
        <directionalLight
          position={[4.6, 2.3, 2.4]}
          intensity={1.75}
          color="#ffa55e"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-3.5}
          shadow-camera-right={3.5}
          shadow-camera-top={3.5}
          shadow-camera-bottom={-1.5}
          shadow-bias={-0.0004}
        />
        <pointLight position={[-1.8, 2.6, 1.5]} intensity={0.35} color="#f5d1b8" />
      </>
    );
  }

  // Default: Warm Tokyo Daylight matching the reference photo
  return (
    <>
      <color attach="background" args={['#e6dfd3']} />
      <ambientLight intensity={0.78} color="#fffaf0" />
      <hemisphereLight args={['#fffdf8', '#c8a982', 0.72]} />
      <directionalLight
        position={[4.5, 3.6, 2.6]}
        intensity={1.65}
        color="#fff2dc"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-1.5}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-1.6, 2.8, 1.6]} intensity={0.45} color="#fff7eb" />
    </>
  );
}

export function TokyoRoomScene() {
  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 38, near: 0.1, far: 30, position: [0.08, 1.48, 3.62] }}
      >
        <LightingRig />
        <Suspense fallback={null}>
          <RoomArchitecture />
          <DeskSetup />
          <RoomDecor />
          <ContactShadows
            position={[0, 0.002, 0]}
            opacity={0.32}
            scale={7}
            blur={2.2}
            far={2.5}
          />
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  );
}
