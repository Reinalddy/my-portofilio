import { useMemo, useState } from 'react';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { lofiEngine } from '../../audio/lofiEngine';
import { ReinOS } from '../os/ReinOS';

function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#181a1f';
    ctx.fillRect(0, 0, 512, 320);

    // Top bar
    ctx.fillStyle = '#22252c';
    ctx.fillRect(0, 0, 512, 22);

    // Left sidebar
    ctx.fillStyle = '#1e2027';
    ctx.fillRect(0, 22, 108, 298);

    // Subtle file tree bars
    ctx.fillStyle = '#474c5c';
    for (let i = 0; i < 8; i++) {
      ctx.fillRect(14, 38 + i * 20, 48 + ((i * 19) % 34), 6);
    }

    // Center 3D viewport preview (inspired by reference laptop screen)
    ctx.fillStyle = '#2a2e38';
    ctx.fillRect(122, 34, 376, 178);
    // Horizon & grid ground
    ctx.fillStyle = '#3c4352';
    ctx.fillRect(122, 134, 376, 78);
    // Warm sunlit cube preview
    ctx.fillStyle = '#d97742';
    ctx.fillRect(285, 102, 42, 42);
    ctx.fillStyle = '#8fa876';
    ctx.fillRect(225, 118, 26, 26);

    // Bottom code / console panel
    ctx.fillStyle = '#14161a';
    ctx.fillRect(122, 222, 376, 86);
    const lineColors = ['#d97742', '#7cb396', '#9ab2d4', '#cbb07a'];
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = lineColors[i % lineColors.length];
      ctx.fillRect(136, 236 + i * 14, 90 + ((i * 47) % 190), 5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRgbKeyboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#191a1d';
    ctx.fillRect(0, 0, 256, 128);
    const grad = ctx.createLinearGradient(14, 0, 242, 0);
    grad.addColorStop(0, '#f08a5d');
    grad.addColorStop(0.5, '#68b0ab');
    grad.addColorStop(1, '#c08497');
    ctx.fillStyle = grad;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        ctx.fillRect(14 + c * 17.5, 16 + r * 18, 13, 12);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function DeskSetup() {
  const cameraMode = usePortfolioStore((s) => s.cameraMode);
  const lightingMode = usePortfolioStore((s) => s.lightingMode);
  const soundEnabled = usePortfolioStore((s) => s.soundEnabled);
  const setCameraMode = usePortfolioStore((s) => s.setCameraMode);
  const setMobileView = usePortfolioStore((s) => s.setMobileView);

  const [monitorHovered, setMonitorHovered] = useState(false);

  const laptopScreenTex = useMemo(() => createLaptopScreenTexture(), []);
  const rgbKeyboardTex = useMemo(() => createRgbKeyboardTexture(), []);

  const ledIntensity =
    lightingMode === 'night' ? 3.2 : lightingMode === 'sunset' ? 1.8 : 0.65;
  const deskGlowPower =
    lightingMode === 'night' ? 2.4 : lightingMode === 'sunset' ? 1.2 : 0.35;

  const handleFocusMonitor = () => {
    if (soundEnabled) lofiEngine.playClick();
    if (cameraMode !== 'monitor') {
      setCameraMode('monitor');
    }
    if (window.innerWidth < 768) {
      // Let the 3D zoom-in animation play smoothly into the LED screen before opening fullscreen ReinOS
      window.setTimeout(() => {
        if (usePortfolioStore.getState().cameraMode === 'monitor') {
          setMobileView('os');
        }
      }, 650);
    }
  };

  return (
    <group name="desk-setup" position={[-0.25, 0, -0.35]}>
      {/* ================= STANDING DESK ================= */}
      {/* Solid Oak Tabletop */}
      <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.28, 0.046, 0.82]} />
        <meshStandardMaterial color="#be8c5a" roughness={0.58} metalness={0.04} />
      </mesh>

      {/* Dual Matte-Black Motorized Legs */}
      <group position={[-0.96, 0, 0]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[0.075, 0.72, 0.075]} />
          <meshStandardMaterial color="#1f1e1d" roughness={0.55} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.08, 0.032, 0.64]} />
          <meshStandardMaterial color="#1c1b1a" roughness={0.5} metalness={0.5} />
        </mesh>
      </group>
      <group position={[0.96, 0, 0]}>
        <mesh position={[0, 0.36, 0]} castShadow>
          <boxGeometry args={[0.075, 0.72, 0.075]} />
          <meshStandardMaterial color="#1f1e1d" roughness={0.55} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.08, 0.032, 0.64]} />
          <meshStandardMaterial color="#1c1b1a" roughness={0.5} metalness={0.5} />
        </mesh>
      </group>
      {/* Under-desk Crossbar */}
      <mesh position={[0, 0.68, -0.1]}>
        <boxGeometry args={[1.9, 0.045, 0.05]} />
        <meshStandardMaterial color="#1c1b1a" roughness={0.6} metalness={0.4} />
      </mesh>
      {/* Height Controller Keypad */}
      <mesh position={[0.74, 0.7, 0.39]} castShadow>
        <boxGeometry args={[0.14, 0.032, 0.045]} />
        <meshStandardMaterial color="#181818" roughness={0.4} />
      </mesh>

      {/* Warm Amber LED Strip behind desk */}
      <mesh position={[0, 0.735, -0.415]}>
        <boxGeometry args={[2.16, 0.014, 0.012]} />
        <meshStandardMaterial
          color="#ffe3b5"
          emissive="#ffaa4c"
          emissiveIntensity={ledIntensity}
          toneMapped={false}
        />
      </mesh>
      <pointLight
        position={[-0.4, 0.86, -0.42]}
        color="#ffae57"
        intensity={deskGlowPower}
        distance={2.2}
        decay={2}
      />
      <pointLight
        position={[0.5, 0.86, -0.42]}
        color="#ffae57"
        intensity={deskGlowPower * 0.85}
        distance={2.2}
        decay={2}
      />

      {/* ================= MODERN 27" LED MONITOR ================= */}
      <group position={[-0.11, 1.15, -0.17]}>
        {/* Monitor Arm Post & Articulated Arm */}
        <mesh position={[0, -0.22, -0.14]} castShadow>
          <cylinderGeometry args={[0.022, 0.024, 0.42, 16]} />
          <meshStandardMaterial color="#232325" roughness={0.45} metalness={0.6} />
        </mesh>
        <mesh position={[0, -0.05, -0.08]} rotation={[0.45, 0, 0]} castShadow>
          <boxGeometry args={[0.04, 0.04, 0.16]} />
          <meshStandardMaterial color="#232325" roughness={0.45} metalness={0.6} />
        </mesh>

        {/* Ultra-thin LED Monitor Chassis */}
        <mesh
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            handleFocusMonitor();
          }}
          onPointerOver={() => {
            if (cameraMode !== 'monitor') {
              setMonitorHovered(true);
              document.body.style.cursor = 'pointer';
            }
          }}
          onPointerOut={() => {
            setMonitorHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <boxGeometry args={[0.94, 0.54, 0.032]} />
          <meshStandardMaterial
            color={monitorHovered && cameraMode !== 'monitor' ? '#2c2c30' : '#1b1c1f'}
            roughness={0.42}
            metalness={0.35}
          />
        </mesh>

        {/* Subtle bottom chin accent */}
        <mesh position={[0, -0.262, 0.017]}>
          <boxGeometry args={[0.94, 0.016, 0.004]} />
          <meshStandardMaterial color="#141517" roughness={0.35} metalness={0.4} />
        </mesh>

        {/* Backing Dark Panel behind HTML */}
        <mesh position={[0, 0.004, 0.017]}>
          <planeGeometry args={[0.9, 0.506]} />
          <meshBasicMaterial color="#111216" />
        </mesh>

        {/* Monitor Light Bar on Top */}
        <group position={[0, 0.285, 0.02]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.013, 0.013, 0.46, 16]} />
            <meshStandardMaterial color="#1f2023" roughness={0.4} metalness={0.65} />
          </mesh>
          <mesh position={[0, -0.012, 0.004]}>
            <boxGeometry args={[0.42, 0.006, 0.01]} />
            <meshStandardMaterial
              color="#fff4e0"
              emissive="#ffd296"
              emissiveIntensity={lightingMode === 'night' ? 3.0 : lightingMode === 'sunset' ? 1.8 : 0.8}
              toneMapped={false}
            />
          </mesh>
          <spotLight
            position={[0, -0.02, 0.05]}
            angle={1.15}
            penumbra={0.8}
            intensity={lightingMode === 'night' ? 2.2 : lightingMode === 'sunset' ? 1.1 : 0.35}
            color="#ffe0b5"
            distance={1.6}
          />
        </group>

        {/* Interactive ReinOS Desktop Embedded on LED Screen */}
        <Html
          transform
          position={[0, 0.004, 0.022]}
          distanceFactor={0.321}
          zIndexRange={[10, 0]}
          style={{
            width: '1120px',
            height: '630px',
            borderRadius: '4px',
            overflow: 'hidden',
            userSelect: 'none',
          }}
        >
          <div
            className="relative h-full w-full"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              if (cameraMode !== 'monitor') {
                handleFocusMonitor();
              }
            }}
          >
            <ReinOS interactive={cameraMode === 'monitor'} />
            {cameraMode !== 'monitor' && (
              <button
                type="button"
                aria-label="Zoom into LED monitor to use ReinOS"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFocusMonitor();
                }}
                className="absolute inset-0 flex cursor-pointer items-end justify-center bg-black/5 pb-8 opacity-0 transition-opacity duration-200 hover:bg-black/20 hover:opacity-100"
              >
                <span className="rounded-md bg-[#181614]/92 px-4 py-2 text-sm font-medium tracking-wide text-[#f4efe6] shadow-lg">
                  Click monitor to enter ReinOS
                </span>
              </button>
            )}
          </div>
        </Html>
      </group>

      {/* ================= LAPTOP ON STAND (RIGHT) ================= */}
      <group position={[0.6, 0.785, -0.08]} rotation={[0, -0.14, 0]}>
        {/* Aluminum Riser Stand */}
        <mesh position={[0, 0.04, 0]} castShadow>
          <boxGeometry args={[0.28, 0.015, 0.24]} />
          <meshStandardMaterial color="#3c3d40" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Laptop Base + RGB Keyboard */}
        <mesh position={[0, 0.065, 0.02]} rotation={[0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.38, 0.018, 0.26]} />
          <meshStandardMaterial color="#1d1e22" roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.075, 0.025]} rotation={[-Math.PI / 2 + 0.22, 0, 0]}>
          <planeGeometry args={[0.34, 0.16]} />
          <meshStandardMaterial
            map={rgbKeyboardTex}
            emissiveMap={rgbKeyboardTex}
            emissive="#ffffff"
            emissiveIntensity={lightingMode === 'night' ? 0.95 : 0.45}
          />
        </mesh>
        {/* Laptop Lid / Screen */}
        <group position={[0, 0.19, -0.11]} rotation={[-0.12, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.24, 0.012]} />
            <meshStandardMaterial color="#1b1c20" roughness={0.4} metalness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.007]}>
            <planeGeometry args={[0.355, 0.218]} />
            <meshStandardMaterial
              map={laptopScreenTex}
              emissiveMap={laptopScreenTex}
              emissive="#ffffff"
              emissiveIntensity={lightingMode === 'night' ? 0.7 : 0.35}
            />
          </mesh>
        </group>
      </group>

      {/* ================= CLOSED MACBOOK IN VERTICAL DOCK (LEFT) ================= */}
      <group position={[-0.78, 0.87, -0.22]} rotation={[0, 0.18, 0]}>
        <mesh position={[0, -0.09, 0]} castShadow>
          <boxGeometry args={[0.06, 0.03, 0.18]} />
          <meshStandardMaterial color="#252527" roughness={0.5} metalness={0.5} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[0.022, 0.23, 0.32]} />
          <meshStandardMaterial color="#b9bcc2" roughness={0.3} metalness={0.82} />
        </mesh>
      </group>

      {/* ================= PERIPHERALS ================= */}
      {/* Dark Felt Desk Mat */}
      <mesh position={[-0.12, 0.766, 0.14]} receiveShadow>
        <boxGeometry args={[0.88, 0.005, 0.36]} />
        <meshStandardMaterial color="#242529" roughness={0.95} />
      </mesh>

      {/* Mechanical Keyboard (65%) */}
      <group position={[-0.24, 0.78, 0.14]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.34, 0.022, 0.125]} />
          <meshStandardMaterial color="#2c2e33" roughness={0.5} metalness={0.35} />
        </mesh>
        {/* Keycap block */}
        <mesh position={[0, 0.013, 0]} castShadow>
          <boxGeometry args={[0.315, 0.012, 0.105]} />
          <meshStandardMaterial color="#e8e2d5" roughness={0.65} />
        </mesh>
        {/* Amber Esc & Enter accent keys */}
        <mesh position={[-0.145, 0.015, -0.038]}>
          <boxGeometry args={[0.02, 0.012, 0.02]} />
          <meshStandardMaterial color="#d97742" roughness={0.55} />
        </mesh>
      </group>

      {/* Wireless Mouse */}
      <mesh position={[0.14, 0.782, 0.15]} castShadow>
        <capsuleGeometry args={[0.028, 0.042, 8, 14]} />
        <meshStandardMaterial color="#222326" roughness={0.4} />
      </mesh>

      {/* Audio Interface / DAC */}
      <mesh position={[0.14, 0.782, -0.08]} castShadow>
        <boxGeometry args={[0.12, 0.036, 0.09]} />
        <meshStandardMaterial color="#1d1e20" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Boom Arm Microphone (Left) */}
      <group position={[-0.98, 0.765, -0.08]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <boxGeometry args={[0.055, 0.04, 0.055]} />
          <meshStandardMaterial color="#1c1c1e" roughness={0.5} />
        </mesh>
        <mesh position={[0.08, 0.24, 0.05]} rotation={[0.1, 0, -0.34]} castShadow>
          <cylinderGeometry args={[0.01, 0.01, 0.48, 10]} />
          <meshStandardMaterial color="#1f1f21" roughness={0.45} metalness={0.6} />
        </mesh>
        <mesh position={[0.25, 0.43, 0.1]} rotation={[0, 0, 1.32]} castShadow>
          <cylinderGeometry args={[0.009, 0.009, 0.34, 10]} />
          <meshStandardMaterial color="#1f1f21" roughness={0.45} metalness={0.6} />
        </mesh>
        {/* Condenser Mic Body */}
        <mesh position={[0.38, 0.37, 0.12]} castShadow>
          <cylinderGeometry args={[0.024, 0.024, 0.11, 14]} />
          <meshStandardMaterial color="#232428" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Pop Filter */}
        <mesh position={[0.42, 0.37, 0.14]} rotation={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.006, 20]} />
          <meshStandardMaterial color="#161618" roughness={0.9} />
        </mesh>
      </group>

      {/* Headphones on Stand (Right) */}
      <group position={[0.95, 0.765, -0.06]}>
        <mesh position={[0, 0.008, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.06, 0.016, 18]} />
          <meshStandardMaterial color="#222224" roughness={0.45} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.13, 0]} castShadow>
          <cylinderGeometry args={[0.008, 0.008, 0.25, 10]} />
          <meshStandardMaterial color="#2a2a2d" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Headband Arch */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <torusGeometry args={[0.068, 0.011, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#1c1c1f" roughness={0.5} />
        </mesh>
        {/* Earcups */}
        <mesh position={[-0.068, 0.17, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.038, 0.038, 0.026, 16]} />
          <meshStandardMaterial color="#252528" roughness={0.45} />
        </mesh>
        <mesh position={[0.068, 0.17, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.038, 0.038, 0.026, 16]} />
          <meshStandardMaterial color="#252528" roughness={0.45} />
        </mesh>
      </group>

      {/* Iced Coffee Glass */}
      <group position={[0.78, 0.765, 0.18]}>
        <mesh position={[0, 0.062, 0]} castShadow>
          <cylinderGeometry args={[0.036, 0.028, 0.12, 16]} />
          <meshStandardMaterial color="#9e6b43" roughness={0.25} transparent opacity={0.86} />
        </mesh>
        <mesh position={[0.008, 0.11, 0]} rotation={[0, 0, -0.14]}>
          <cylinderGeometry args={[0.0035, 0.0035, 0.15, 8]} />
          <meshStandardMaterial color="#f2ece1" roughness={0.4} />
        </mesh>
      </group>

      {/* Open Notebook & Pen */}
      <group position={[0.5, 0.77, 0.22]} rotation={[0, 0.08, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.25, 0.012, 0.17]} />
          <meshStandardMaterial color="#f3eee4" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.007, 0]}>
          <boxGeometry args={[0.004, 0.004, 0.168]} />
          <meshStandardMaterial color="#c4baaa" roughness={0.9} />
        </mesh>
      </group>

      {/* Desk Plant (Far Left) */}
      <group position={[-1.02, 0.765, 0.12]}>
        <mesh position={[0, 0.055, 0]} castShadow>
          <cylinderGeometry args={[0.062, 0.048, 0.11, 18]} />
          <meshStandardMaterial color="#dfdad0" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.145, 0]} castShadow>
          <dodecahedronGeometry args={[0.085, 1]} />
          <meshStandardMaterial color="#4f7447" roughness={0.78} />
        </mesh>
      </group>

      {/* Woven Wastebasket (Under Desk Left) */}
      <mesh position={[-1.18, 0.16, 0.05]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.11, 0.32, 18]} />
        <meshStandardMaterial color="#9b7c59" roughness={0.9} />
      </mesh>

      {/* ================= ERGONOMIC MESH CHAIR (LEFT-ANGLED) ================= */}
      {/* Positioned cleanly to the left of center so it matches the reference photo
          and stays out of the camera frustum when zoomed into the monitor */}
      <group position={[-0.78, 0, 0.62]} rotation={[0, 0.42, 0]}>
        {/* 5-star base & center cylinder */}
        <mesh position={[0, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.028, 0.38, 14]} />
          <meshStandardMaterial color="#232325" roughness={0.4} metalness={0.7} />
        </mesh>
        {[0, 1, 2, 3, 4].map((idx) => {
          const angle = (idx * Math.PI * 2) / 5;
          return (
            <mesh
              key={idx}
              position={[Math.sin(angle) * 0.15, 0.06, Math.cos(angle) * 0.15]}
              rotation={[0, angle, 0]}
              castShadow
            >
              <boxGeometry args={[0.032, 0.028, 0.32]} />
              <meshStandardMaterial color="#252528" roughness={0.45} metalness={0.6} />
            </mesh>
          );
        })}
        {/* Seat Pan */}
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.055, 0.46]} />
          <meshStandardMaterial color="#292a2d" roughness={0.82} />
        </mesh>
        {/* Ergonomic Backrest */}
        <mesh position={[0, 0.78, 0.2]} rotation={[0.12, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.45, 0.58, 0.045]} />
          <meshStandardMaterial color="#26272a" roughness={0.85} />
        </mesh>
        {/* Armrests */}
        <mesh position={[-0.25, 0.61, 0.02]} castShadow>
          <boxGeometry args={[0.055, 0.025, 0.26]} />
          <meshStandardMaterial color="#1f2023" roughness={0.6} />
        </mesh>
        <mesh position={[0.25, 0.61, 0.02]} castShadow>
          <boxGeometry args={[0.055, 0.025, 0.26]} />
          <meshStandardMaterial color="#1f2023" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}
