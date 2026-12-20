import { useEffect, useMemo, useState } from 'react';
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
  const sourceTexture = useTexture(imageUrl);

  // Clone and apply aspect-ratio "cover" UV mapping so 16:9 artwork never stretches
  const texture = useMemo(() => {
    const tex = sourceTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;

    const img = tex.image as { width?: number; height?: number } | undefined;
    if (img?.width && img?.height) {
      const imageAspect = img.width / img.height;
      const frameAspect = (width - 0.02) / (height - 0.02);

      if (imageAspect > frameAspect) {
        const scaleX = frameAspect / imageAspect;
        tex.repeat.set(scaleX, 1);
        tex.offset.set((1 - scaleX) / 2, 0);
      } else {
        const scaleY = imageAspect / frameAspect;
        tex.repeat.set(1, scaleY);
        tex.offset.set(0, (1 - scaleY) / 2);
      }
    }
    tex.needsUpdate = true;
    return tex;
  }, [sourceTexture, width, height]);

  const frameBorder = 0.03;
  const matBorder = 0.036;

  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width + frameBorder * 2, height + frameBorder * 2, 0.026]} />
        <meshStandardMaterial color="#c49a6c" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0, 0.014]}>
        <planeGeometry args={[width + matBorder, height + matBorder]} />
        <meshStandardMaterial color="#f7f4ee" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0.016]}>
        <planeGeometry args={[width - 0.02, height - 0.02]} />
        <meshStandardMaterial map={texture} roughness={0.5} />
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

/**
 * Removes solid white exterior background via border flood-fill so Miku's white top
 * stays 100% opaque while the outer backdrop becomes cleanly transparent.
 */
function useCutoutTexture(imageUrl: string, stripWhiteBg: boolean) {
  const [result, setResult] = useState<{
    texture: THREE.Texture | null;
    aspect: number;
  }>({ texture: null, aspect: 0.6 });

  useEffect(() => {
    let disposed = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      if (disposed) return;

      const maxDim = 640;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, w, h);

      if (stripWhiteBg) {
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const isNearWhite = (idx: number) => {
          const p = idx * 4;
          return data[p] > 236 && data[p + 1] > 236 && data[p + 2] > 236;
        };

        const enqueue = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          if (!isNearWhite(idx)) return;
          visited[idx] = 1;
          queue[tail++] = idx;
        };

        // Seed flood fill from all 4 outer edges
        for (let x = 0; x < w; x++) {
          enqueue(x, 0);
          enqueue(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueue(0, y);
          enqueue(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          const p = idx * 4;
          data[p + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;
          enqueue(x + 1, y);
          enqueue(x - 1, y);
          enqueue(x, y + 1);
          enqueue(x, y - 1);
        }

        ctx.putImageData(imageData, 0, 0);
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      setResult({ texture: tex, aspect: w / h });
    };

    return () => {
      disposed = true;
    };
  }, [imageUrl, stripWhiteBg]);

  return result;
}

interface MikuStandeeProps {
  position: [number, number, number];
  imageUrl: string;
  height?: number;
  stripWhiteBg?: boolean;
  rotationY?: number;
  accentColor?: string;
}

function MikuAcrylicStandee({
  position,
  imageUrl,
  height = 0.21,
  stripWhiteBg = false,
  rotationY = 0,
  accentColor = '#39c5bb',
}: MikuStandeeProps) {
  const { texture, aspect } = useCutoutTexture(imageUrl, stripWhiteBg);
  const width = height * aspect;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Glossy Display Base with Miku Teal Accent Ring */}
      <mesh position={[0, 0.006, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.048, 0.052, 0.012, 24]} />
        <meshStandardMaterial color="#f2f6f6" roughness={0.22} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.0125, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.041, 0.047, 24]} />
        <meshStandardMaterial color={accentColor} roughness={0.35} />
      </mesh>

      {/* Acrylic Standee Print */}
      {texture && (
        <mesh position={[0, 0.012 + height / 2, 0]} castShadow>
          <planeGeometry args={[width, height]} />
          <meshStandardMaterial
            map={texture}
            transparent
            alphaTest={0.35}
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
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
      <mesh position={[0, 1.05, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 2.1, 0.03]} />
        <meshStandardMaterial color="#f2efe8" roughness={0.75} />
      </mesh>
      <mesh position={[-0.395, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.035, 2.1, 0.32]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>
      <mesh position={[0.395, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.035, 2.1, 0.32]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.09, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.045, 0.34]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.82, 0.08, 0.32]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.7} />
      </mesh>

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
      {/* Left Large Poster (Your Name Couple) */}
      <FramedPoster
        position={[-1.65, 1.65, -0.91]}
        width={0.64}
        height={0.84}
        imageUrl="/images/your-name-couple-3840x2160-25439.jpg"
      />

      {/* Center Top Landscape Poster (Kimi no Na wa 5K) */}
      <FramedPoster
        position={[0.25, 1.98, -0.91]}
        width={0.5}
        height={0.32}
        imageUrl="/images/kimi-no-na-wa-5k-3840x2160-14936.jpg"
      />

      {/* Right Large Poster (Mitsuha Miyamizu) */}
      <FramedPoster
        position={[0.98, 1.66, -0.91]}
        width={0.58}
        height={0.8}
        imageUrl="/images/mitsuha-miyamizu-3840x2160-14910.jpg"
      />

      {/* Small Lower Right Poster (Taki Tachibana Lo-Fi) */}
      <FramedPoster
        position={[0.98, 0.96, -0.91]}
        width={0.44}
        height={0.28}
        imageUrl="/images/taki-tachibana-lofi-3840x2160-14933.jpg"
      />

      {/* Side Left Wall Poster (Kimi no Na wa Comet) */}
      <FramedPoster
        position={[-3.11, 1.66, 0.1]}
        rotation={[0, Math.PI / 2, 0]}
        width={0.58}
        height={0.82}
        imageUrl="/images/kimi-no-na-wa-3840x2160-27358.jpg"
      />

      {/* Floating Shelf 1 (Upper Left — Project SEKAI Miku Collection) */}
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
        <MikuAcrylicStandee
          position={[-0.27, 0.016, 0.01]}
          imageUrl="/images/figure/miku/miku-virtual-singer.png"
          height={0.22}
          accentColor="#39c5bb"
          rotationY={0.1}
        />
        <MikuAcrylicStandee
          position={[-0.09, 0.016, 0.015]}
          imageUrl="/images/figure/miku/miku-leoneed.png"
          height={0.23}
          accentColor="#4455dd"
          rotationY={0.04}
        />
        <MikuAcrylicStandee
          position={[0.09, 0.016, 0.01]}
          imageUrl="/images/figure/miku/miku-mmj.png"
          height={0.23}
          accentColor="#79c843"
          rotationY={-0.05}
        />
        <MikuAcrylicStandee
          position={[0.27, 0.016, 0.01]}
          imageUrl="/images/figure/miku/miku-vbs.png"
          height={0.22}
          accentColor="#e8356b"
          rotationY={-0.12}
        />
      </group>

      {/* Floating Shelf 2 (Middle Right — Full Hatsune Miku Collection) */}
      <group
        position={[0.18, 1.54, -0.82]}
        onClick={(e) => {
          e.stopPropagation();
          setCameraMode('shelf');
        }}
      >
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.032, 0.18]} />
          <meshStandardMaterial color="#c49464" roughness={0.65} />
        </mesh>
        <MikuAcrylicStandee
          position={[-0.29, 0.016, 0.01]}
          imageUrl="/images/figure/miku/miku-leoneed-v1.png"
          height={0.21}
          accentColor="#4455dd"
          rotationY={0.1}
        />
        <MikuAcrylicStandee
          position={[-0.145, 0.016, 0.015]}
          imageUrl="/images/figure/miku/miku-niigo.png"
          height={0.23}
          accentColor="#884499"
          rotationY={0.05}
        />
        <MikuAcrylicStandee
          position={[0.0, 0.016, 0.01]}
          imageUrl="/images/figure/miku/miku-mmj-v1.png"
          height={0.21}
          accentColor="#79c843"
          rotationY={0}
        />
        <MikuAcrylicStandee
          position={[0.145, 0.016, 0.015]}
          imageUrl="/images/figure/miku/miku-wxs.png"
          height={0.22}
          accentColor="#f2992e"
          rotationY={-0.06}
        />
        <MikuAcrylicStandee
          position={[0.29, 0.016, 0.01]}
          imageUrl="/images/figure/miku/miku-virtual-singer.png"
          height={0.21}
          accentColor="#39c5bb"
          rotationY={-0.12}
        />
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
