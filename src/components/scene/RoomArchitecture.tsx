import { useMemo } from 'react';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

function createWoodPlankTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c9a67c';
    ctx.fillRect(0, 0, 512, 512);

    const plankCount = 8;
    const plankHeight = 512 / plankCount;

    for (let i = 0; i < plankCount; i++) {
      const y = i * plankHeight;
      const shade = (i % 3) * 6 - 6;
      ctx.fillStyle = `rgb(${202 + shade}, ${167 + shade}, ${126 + shade})`;
      ctx.fillRect(0, y, 512, plankHeight);

      // Subtle wood grain streaks
      for (let g = 0; g < 18; g++) {
        ctx.fillStyle = `rgba(120, 82, 46, ${0.035 + (g % 4) * 0.012})`;
        const gy = y + ((g * 3.7) % (plankHeight - 2));
        ctx.fillRect(0, gy, 512, 1.2);
      }

      // Plank seam
      ctx.fillStyle = 'rgba(92, 64, 38, 0.28)';
      ctx.fillRect(0, y, 512, 1.5);

      // Vertical plank joint
      const jointX = ((i * 173 + 90) % 440) + 36;
      ctx.fillRect(jointX, y, 1.5, plankHeight);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 2.8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function RoomArchitecture() {
  const lightingMode = usePortfolioStore((s) => s.lightingMode);
  const floorTexture = useMemo(() => createWoodPlankTexture(), []);

  const wallColor =
    lightingMode === 'daylight'
      ? '#efe9de'
      : lightingMode === 'sunset'
        ? '#e8d7c6'
        : '#36322f';

  const ceilingColor =
    lightingMode === 'daylight'
      ? '#f7f3eb'
      : lightingMode === 'sunset'
        ? '#ead8c8'
        : '#2b2826';

  const trimColor = lightingMode === 'night' ? '#4a4541' : '#f5f2ec';

  return (
    <group name="room-architecture">
      {/* Light Oak Hardwood Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.7]} receiveShadow>
        <planeGeometry args={[7.2, 5.2]} />
        <meshStandardMaterial map={floorTexture} roughness={0.62} metalness={0.04} />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 1.75, -1.0]} receiveShadow>
        <boxGeometry args={[7.2, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.92} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-3.2, 1.75, 0.8]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[4.4, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.92} />
      </mesh>

      {/* Right Wall */}
      <mesh position={[3.2, 1.75, 0.8]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[4.4, 3.5, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.92} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.45, 0.7]}>
        <planeGeometry args={[7.2, 5.2]} />
        <meshStandardMaterial color={ceilingColor} roughness={0.95} />
      </mesh>

      {/* Baseboard Trim - Back, Left, Right */}
      <mesh position={[0, 0.06, -0.92]} receiveShadow>
        <boxGeometry args={[6.4, 0.12, 0.04]} />
        <meshStandardMaterial color={trimColor} roughness={0.7} />
      </mesh>
      <mesh position={[-3.12, 0.06, 0.8]} receiveShadow>
        <boxGeometry args={[0.04, 0.12, 4.2]} />
        <meshStandardMaterial color={trimColor} roughness={0.7} />
      </mesh>
      <mesh position={[3.12, 0.06, 0.8]} receiveShadow>
        <boxGeometry args={[0.04, 0.12, 4.2]} />
        <meshStandardMaterial color={trimColor} roughness={0.7} />
      </mesh>

      {/* Crown Molding */}
      <mesh position={[0, 3.36, -0.91]}>
        <boxGeometry args={[6.4, 0.1, 0.06]} />
        <meshStandardMaterial color={trimColor} roughness={0.75} />
      </mesh>
      <mesh position={[-3.11, 3.36, 0.8]}>
        <boxGeometry args={[0.06, 0.1, 4.2]} />
        <meshStandardMaterial color={trimColor} roughness={0.75} />
      </mesh>
      <mesh position={[3.11, 3.36, 0.8]}>
        <boxGeometry args={[0.06, 0.1, 4.2]} />
        <meshStandardMaterial color={trimColor} roughness={0.75} />
      </mesh>

      {/* Subtle warm sunlight patch on floor during daylight/sunset */}
      {lightingMode !== 'night' && (
        <mesh rotation={[-Math.PI / 2, 0, -0.22]} position={[0.45, 0.003, 0.85]}>
          <planeGeometry args={[2.6, 1.35]} />
          <meshBasicMaterial
            color={lightingMode === 'sunset' ? '#ffb36b' : '#fff3dc'}
            transparent
            opacity={lightingMode === 'sunset' ? 0.18 : 0.12}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
