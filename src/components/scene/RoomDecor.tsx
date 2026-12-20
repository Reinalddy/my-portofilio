import { useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '../../store/usePortfolioStore';

interface FramedPosterProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height: number;
  imageUrl: string;
}

function FramedPoster({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  imageUrl,
}: FramedPosterProps) {
  const texture = useTexture(imageUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  const frameBorder = 0.032;
  const matBorder = 0.04;

  return (
    <group position={position} rotation={rotation}>
      {/* Natural Oak Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width + frameBorder * 2, height + frameBorder * 2, 0.026]} />
        <meshStandardMaterial color="#c49a6c" roughness={0.62} />
      </mesh>
      {/* White Mat Board */}
      <mesh position={[0, 0, 0.014]}>
        <planeGeometry args={[width + matBorder, height + matBorder]} />
        <meshStandardMaterial color="#f7f4ee" roughness={0.9} />
      </mesh>
      {/* Anime Artwork */}
      <mesh position={[0, 0, 0.016]}>
        <planeGeometry args={[width - 0.02, height - 0.02]} />
        <meshStandardMaterial map={texture} roughness={0.55} />
      </mesh>
    </group>
  );
}

function NeonWaveLight({ position }: { position: [number, number, number] }) {
  const lightingMode = usePortfolioStore((s) => s.lightingMode);

  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.16, -0.02, 0),
      new THREE.Vector3(-0.1, 0.05, 0),
      new THREE.Vector3(-0.04, -0.04, 0),
      new THREE.Vector3(0.02, 0.05, 0),
      new THREE.Vector3(0.08, -0.04, 0),
      new THREE.Vector3(0.15, 0.03, 0),
    ]);
  }, []);

  const intensity =
    lightingMode === 'night' ? 2.6 : lightingMode === 'sunset' ? 1.5 : 0.7;

  return (
    <group position={position}>
      <mesh>
        <tubeGeometry args={[curve, 48, 0.009, 10, false]} />
        <meshStandardMaterial
          color="#fff1d6"
          emissive="#ffbd6b"
          emissiveIntensity={intensity}
          toneMapped={false}
        />
      </mesh>
      {/* Subtle wall glow light */}
      <pointLight
        position={[0, 0, 0.14]}
        color="#ffbe73"
        intensity={lightingMode === 'night' ? 1.15 : lightingMode === 'sunset' ? 0.5 : 0.15}
        distance={1.6}
        decay={2}
      />
    </group>
  );
}

function ChibiFigure({
  position,
  hairColor,
  outfitColor,
  scale = 1,
}: {
  position: [number, number, number];
  hairColor: string;
  outfitColor: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Stand */}
      <mesh position={[0, 0.005, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.038, 0.01, 16]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.4} />
      </mesh>
      {/* Body */}
      <mesh position={[0, 0.048, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.026, 0.072, 12]} />
        <meshStandardMaterial color={outfitColor} roughness={0.55} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.105, 0]} castShadow>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshStandardMaterial color="#f6decb" roughness={0.6} />
      </mesh>
      {/* Hair cap */}
      <mesh position={[0, 0.114, -0.004]} castShadow>
        <sphereGeometry args={[0.034, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color={hairColor} roughness={0.5} />
      </mesh>
    </group>
  );
}

function CatPlushie({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Seated plush body */}
      <mesh position={[0, 0.055, 0]} castShadow>
        <capsuleGeometry args={[0.045, 0.04, 8, 16]} />
        <meshStandardMaterial color="#f2efe9" roughness={0.9} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.024, 0.022, 0.036]} rotation={[Math.PI / 2, 0, 0.15]} castShadow>
        <capsuleGeometry args={[0.014, 0.03, 6, 10]} />
        <meshStandardMaterial color="#272527" roughness={0.85} />
      </mesh>
      <mesh position={[0.024, 0.022, 0.036]} rotation={[Math.PI / 2, 0, -0.15]} castShadow>
        <capsuleGeometry args={[0.014, 0.03, 6, 10]} />
        <meshStandardMaterial color="#272527" roughness={0.85} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.132, 0.004]} castShadow>
        <sphereGeometry args={[0.054, 18, 18]} />
        <meshStandardMaterial color="#f7dfd0" roughness={0.8} />
      </mesh>
      {/* Dark anime hair */}
      <mesh position={[0, 0.144, -0.006]} castShadow>
        <sphereGeometry args={[0.058, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color="#232126" roughness={0.82} />
      </mesh>
      {/* Cat ears */}
      <mesh position={[-0.036, 0.195, 0]} rotation={[0, 0, 0.28]} castShadow>
        <coneGeometry args={[0.018, 0.04, 4]} />
        <meshStandardMaterial color="#232126" roughness={0.82} />
      </mesh>
      <mesh position={[0.036, 0.195, 0]} rotation={[0, 0, -0.28]} castShadow>
        <coneGeometry args={[0.018, 0.04, 4]} />
        <meshStandardMaterial color="#232126" roughness={0.82} />
      </mesh>
    </group>
  );
}

function MiniPlant({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.028, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.02, 0.055, 14]} />
        <meshStandardMaterial color="#e7e1d6" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.068, 0]} castShadow>
        <dodecahedronGeometry args={[0.034, 0]} />
        <meshStandardMaterial color="#5c7d53" roughness={0.8} />
      </mesh>
    </group>
  );
}

function MangaBookcase({ position }: { position: [number, number, number] }) {
  const shelfRows = useMemo(() => {
    const palette = [
      '#f2efe9',
      '#e9e2d6',
      '#d86b52',
      '#4f738a',
      '#e4b964',
      '#393634',
      '#6d8b6b',
      '#d9c7b0',
    ];
    const rows: Array<
      Array<{ x: number; w: number; h: number; color: string }>
    > = [];

    for (let r = 0; r < 5; r++) {
      const books: Array<{ x: number; w: number; h: number; color: string }> = [];
      let cursor = -0.34;
      let idx = 0;
      while (cursor < 0.31) {
        // Leave a little breathing space on some shelves
        if (r === 1 && cursor > 0.08 && cursor < 0.2) {
          cursor += 0.12;
          continue;
        }
        const w = 0.024 + ((r * 7 + idx * 13) % 3) * 0.008;
        const h = 0.18 + ((r * 5 + idx * 11) % 4) * 0.018;
        const color = palette[(r * 3 + idx * 5) % palette.length];
        books.push({ x: cursor + w / 2, w, h, color });
        cursor += w + 0.004;
        idx++;
      }
      rows.push(books);
    }
    return rows;
  }, []);

  return (
    <group position={position}>
      {/* Outer cabinet frame */}
      <mesh position={[0, 1.05, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 2.1, 0.03]} />
        <meshStandardMaterial color="#f2efe8" roughness={0.75} />
      </mesh>
      {/* Left & right side panels */}
      <mesh position={[-0.395, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.035, 2.1, 0.32]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>
      <mesh position={[0.395, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.035, 2.1, 0.32]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>
      {/* Top & bottom cap */}
      <mesh position={[0, 2.09, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.045, 0.34]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 0.08, 0.32]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>

      {/* Shelves + Manga volumes */}
      {[0.14, 0.52, 0.9, 1.28, 1.66].map((y, rowIdx) => (
        <group key={y} position={[0, y, 0]}>
          <mesh position={[0, 0, 0]} receiveShadow>
            <boxGeometry args={[0.78, 0.025, 0.3]} />
            <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
          </mesh>
          {shelfRows[rowIdx].map((book, bIdx) => (
            <mesh
              key={bIdx}
              position={[book.x, 0.013 + book.h / 2, 0.02]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[book.w, book.h, 0.17]} />
              <meshStandardMaterial color={book.color} roughness={0.78} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export function RoomDecor() {
  const setCameraMode = usePortfolioStore((s) => s.setCameraMode);

  return (
    <group name="room-decor">
      {/* Left Large Anime Train Poster */}
      <FramedPoster
        position={[-1.65, 1.65, -0.91]}
        width={0.62}
        height={0.86}
        imageUrl="/art/poster-train.jpg"
      />

      {/* Center Small Tokyo Sunset Poster */}
      <FramedPoster
        position={[0.25, 1.98, -0.91]}
        width={0.44}
        height={0.33}
        imageUrl="/art/poster-sunset.jpg"
      />

      {/* Right Large Floating Island Poster */}
      <FramedPoster
        position={[0.98, 1.66, -0.91]}
        width={0.58}
        height={0.82}
        imageUrl="/art/poster-island.jpg"
      />

      {/* Small Lower Right Poster */}
      <FramedPoster
        position={[0.98, 0.96, -0.91]}
        width={0.34}
        height={0.34}
        imageUrl="/art/poster-sunset.jpg"
      />

      {/* Side Left Wall Poster */}
      <FramedPoster
        position={[-3.11, 1.66, 0.1]}
        rotation={[0, Math.PI / 2, 0]}
        width={0.55}
        height={0.82}
        imageUrl="/art/poster-island.jpg"
      />

      {/* Floating Shelf 1 (Upper Left above monitor) */}
      <group
        position={[-0.78, 1.78, -0.82]}
        onClick={(e) => {
          e.stopPropagation();
          setCameraMode('shelf');
        }}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.032, 0.18]} />
          <meshStandardMaterial color="#c49464" roughness={0.65} />
        </mesh>
        <ChibiFigure position={[-0.27, 0.016, 0]} hairColor="#4e79c7" outfitColor="#2b3042" />
        <ChibiFigure position={[-0.12, 0.016, 0.01]} hairColor="#2d2926" outfitColor="#e0dbd1" scale={0.92} />
        <ChibiFigure position={[0.04, 0.016, 0]} hairColor="#59b9b3" outfitColor="#39404f" />
        <ChibiFigure position={[0.21, 0.016, 0]} hairColor="#3b5ea8" outfitColor="#e8e5df" scale={1.12} />
      </group>

      {/* Floating Shelf 2 (Middle Right with Cat Plushie) */}
      <group
        position={[0.18, 1.54, -0.82]}
        onClick={(e) => {
          e.stopPropagation();
          setCameraMode('shelf');
        }}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.74, 0.032, 0.18]} />
          <meshStandardMaterial color="#c49464" roughness={0.65} />
        </mesh>
        <MiniPlant position={[-0.29, 0.016, 0.01]} />
        <CatPlushie position={[-0.14, 0.016, 0.01]} />
        <MiniPlant position={[0.01, 0.016, 0.01]} />
        <ChibiFigure position={[0.14, 0.016, 0]} hairColor="#e6e2da" outfitColor="#2e3b5c" scale={0.9} />
        <ChibiFigure position={[0.26, 0.016, 0]} hairColor="#b34a39" outfitColor="#e3c766" scale={0.95} />
      </group>

      {/* Warm Neon Wave Light */}
      <NeonWaveLight position={[0.38, 1.24, -0.9]} />

      {/* Tall White Manga Bookcase */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          setCameraMode('bookshelf');
        }}
      >
        <MangaBookcase position={[1.92, 0, -0.74]} />
      </group>

      {/* Corkboard on Right Wall */}
      <group position={[3.11, 1.65, 0.12]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.68, 0.88, 0.03]} />
          <meshStandardMaterial color="#b8895b" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.016]}>
          <planeGeometry args={[0.6, 0.8]} />
          <meshStandardMaterial color="#ba8e63" roughness={0.95} />
        </mesh>
        {/* Pinned sticky notes */}
        <mesh position={[-0.14, 0.18, 0.019]} rotation={[0, 0, 0.06]}>
          <planeGeometry args={[0.14, 0.14]} />
          <meshStandardMaterial color="#f5e69e" roughness={0.85} />
        </mesh>
        <mesh position={[0.12, 0.08, 0.019]} rotation={[0, 0, -0.05]}>
          <planeGeometry args={[0.15, 0.18]} />
          <meshStandardMaterial color="#f4efe6" roughness={0.85} />
        </mesh>
        <mesh position={[-0.08, -0.14, 0.019]} rotation={[0, 0, -0.04]}>
          <planeGeometry args={[0.16, 0.12]} />
          <meshStandardMaterial color="#f2c4b3" roughness={0.85} />
        </mesh>
      </group>

      {/* Basketball on Floor */}
      <mesh position={[1.18, 0.125, -0.58]} castShadow receiveShadow>
        <sphereGeometry args={[0.125, 24, 24]} />
        <meshStandardMaterial color="#c96534" roughness={0.72} />
      </mesh>

      {/* Yoga Mat & Foam Roller on Far Right */}
      <mesh position={[2.68, 0.34, -0.45]} castShadow receiveShadow>
        <cylinderGeometry args={[0.075, 0.075, 0.68, 20]} />
        <meshStandardMaterial color="#59544e" roughness={0.88} />
      </mesh>
      <mesh position={[2.82, 0.19, -0.25]} castShadow receiveShadow>
        <cylinderGeometry args={[0.065, 0.065, 0.38, 18]} />
        <meshStandardMaterial color="#272624" roughness={0.8} />
      </mesh>
    </group>
  );
}
