"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Procedural soft circular sprite texture
function createSoftSpriteTexture(
  innerColor: string,
  midColor: string
): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      2,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

interface SnowfallProps {
  count?: number;
}

export function Snowfall({ count = 3200 }: SnowfallProps) {
  const nearRef = useRef<THREE.Points>(null);
  const farRef = useRef<THREE.Points>(null);

  const snowTexture = useMemo(
    () =>
      createSoftSpriteTexture(
        "rgba(255,255,255,1)",
        "rgba(235,245,255,0.65)"
      ),
    []
  );

  const nearCount = Math.floor(count * 0.45);
  const farCount = count - nearCount;

  const nearData = useMemo(() => {
    const pos = new Float32Array(nearCount * 3);
    const spd = new Float32Array(nearCount);
    const phase = new Float32Array(nearCount);
    for (let i = 0; i < nearCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 105;
      pos[i * 3 + 1] = Math.random() * 46 + 1.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 105;
      spd[i] = 0.042 + Math.random() * 0.048;
      phase[i] = Math.random() * Math.PI * 2;
    }
    return { pos, spd, phase };
  }, [nearCount]);

  const farData = useMemo(() => {
    const pos = new Float32Array(farCount * 3);
    const spd = new Float32Array(farCount);
    const phase = new Float32Array(farCount);
    for (let i = 0; i < farCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 155;
      pos[i * 3 + 1] = Math.random() * 60 + 1.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 155;
      spd[i] = 0.025 + Math.random() * 0.035;
      phase[i] = Math.random() * Math.PI * 2;
    }
    return { pos, spd, phase };
  }, [farCount]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dtScale = Math.min(delta, 0.05) * 60;
    const animateLayer = (
      ref: React.RefObject<THREE.Points | null>,
      data: { pos: Float32Array; spd: Float32Array; phase: Float32Array },
      n: number,
      maxY: number,
      sway: number
    ) => {
      if (!ref.current) return;
      const attr = ref.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < n; i++) {
        const idx = i * 3;
        arr[idx + 1] -= data.spd[i] * dtScale;
        arr[idx] += Math.sin(t * 0.75 + data.phase[i]) * sway * dtScale;
        arr[idx + 2] += Math.cos(t * 0.55 + data.phase[i]) * (sway * 0.7) * dtScale;
        if (arr[idx + 1] < 0.4) {
          arr[idx + 1] = maxY;
        }
      }
      attr.needsUpdate = true;
    };

    animateLayer(nearRef, nearData, nearCount, 46, 0.02);
    animateLayer(farRef, farData, farCount, 60, 0.011);
  });

  return (
    <group>
      {/* Fine, crisp, delicate snowfall (reduced particle size, high density) */}
      <points ref={nearRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nearData.pos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={snowTexture}
          color="#ffffff"
          size={0.28}
          transparent
          opacity={0.9}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      {/* Distant fine winter snow mist */}
      <points ref={farRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[farData.pos, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={snowTexture}
          color="#e4f0ff"
          size={0.16}
          transparent
          opacity={0.72}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function ChimneySmoke() {
  const puffsRef = useRef<Array<THREE.Sprite | null>>([]);
  const puffCount = 26;

  const smokeTexture = useMemo(
    () =>
      createSoftSpriteTexture(
        "rgba(232,240,248,0.46)",
        "rgba(185,204,224,0.16)"
      ),
    []
  );

  const sources: Array<[number, number, number]> = useMemo(
    () => [
      [-6.5, 17.3, -5.8],
      [6.8, 16.9, -5.8],
    ],
    []
  );

  const puffSeeds = useMemo(
    () =>
      Array.from({ length: puffCount }, (_, i) => ({
        chimney: i % 2,
        phase: (i / puffCount) * 1.0,
        speed: 0.085 + (i % 5) * 0.012,
        driftX: 0.22 + (i % 3) * 0.08,
        driftZ: -0.08 + ((i % 4) - 1.5) * 0.05,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    puffSeeds.forEach((seed, idx) => {
      const sprite = puffsRef.current[idx];
      if (!sprite) return;
      const src = sources[seed.chimney];
      const life = (t * seed.speed + seed.phase) % 1.0;
      const rise = life * 13.5;

      sprite.position.set(
        src[0] + rise * seed.driftX + Math.sin(t * 1.1 + idx) * (0.25 + life * 0.85),
        src[1] + rise,
        src[2] + rise * seed.driftZ + Math.cos(t * 0.8 + idx) * (0.2 + life * 0.65)
      );

      const scale = 1.1 + life * 4.2;
      sprite.scale.set(scale, scale, 1);

      const mat = sprite.material as THREE.SpriteMaterial;
      const fadeIn = Math.min(1, life * 4.5);
      const fadeOut = Math.max(0, 1 - Math.pow(life, 1.6));
      mat.opacity = fadeIn * fadeOut * 0.42;
    });
  });

  return (
    <group>
      {puffSeeds.map((_, idx) => (
        <sprite
          key={idx}
          ref={(el) => {
            puffsRef.current[idx] = el;
          }}
        >
          <spriteMaterial
            map={smokeTexture}
            color="#dbe8f5"
            transparent
            opacity={0.35}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}

export function FireplaceLight() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!lightRef.current) return;
    const t = state.clock.elapsedTime;
    lightRef.current.intensity =
      8.5 + Math.sin(t * 11) * 2.0 + Math.cos(t * 7.5) * 1.2;
  });

  return (
    <pointLight
      ref={lightRef}
      position={[-9.6, 4.5, -1.5]}
      color="#ff7a24"
      intensity={8.5}
      distance={12}
      decay={2}
    />
  );
}

export function WinterMoon() {
  return (
    <group position={[-48, 52, -78]}>
      <mesh>
        <sphereGeometry args={[6.2, 24, 24]} />
        <meshBasicMaterial color="#eef6ff" />
      </mesh>
      <mesh>
        <sphereGeometry args={[9.5, 20, 20]} />
        <meshBasicMaterial
          color="#8ab8ff"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

// 4-Channel Alternating Real Vibrant Christmas Colors (Real Red, Bright Gold, Real Green, Pure White)
const BLINK_CHANNELS = [
  { color: "#FF1A2B", phase: 0 },
  { color: "#FFD700", phase: Math.PI * 0.5 },
  { color: "#00E050", phase: Math.PI },
  { color: "#FFFFFF", phase: Math.PI * 1.5 },
];

export function MansionFestiveLights() {
  const meshRefs = useRef<Array<THREE.InstancedMesh | null>>([]);
  const matRefs = useRef<Array<THREE.MeshBasicMaterial | null>>([]);
  const baseColors = useMemo(
    () => BLINK_CHANNELS.map((c) => new THREE.Color(c.color)),
    []
  );

  const channelPoints = useMemo(() => {
    const groups: Array<Array<[number, number, number]>> = [[], [], [], []];
    let counter = 0;

    const addLine = (
      a: [number, number, number],
      b: [number, number, number],
      n: number,
      sag = 0.14
    ) => {
      for (let i = 0; i < n; i++) {
        const t = i / Math.max(1, n - 1);
        const x = a[0] + (b[0] - a[0]) * t;
        const y = a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag;
        const z = a[2] + (b[2] - a[2]) * t;
        groups[counter % 4].push([x, y, z]);
        counter++;
      }
    };

    // 1. Entire Upper Roof Eave Perimeter (Front, Rear, West, East)
    addLine([-11.8, 10.2, 4.1], [11.8, 10.2, 4.1], 32, 0.08);
    addLine([-11.8, 10.2, -12.1], [11.8, 10.2, -12.1], 32, 0.08);
    addLine([-11.8, 10.2, 4.1], [-11.8, 10.2, -12.1], 24, 0.08);
    addLine([11.8, 10.2, 4.1], [11.8, 10.2, -12.1], 24, 0.08);

    // 2. Inter-floor Timber Belt Lights (Front, Rear, West, East at Y = 7.05)
    addLine([-11.3, 7.05, 3.45], [11.3, 7.05, 3.45], 28, 0.12);
    addLine([-11.3, 7.05, -11.45], [11.3, 7.05, -11.45], 28, 0.12);
    addLine([-11.3, 7.05, 3.45], [-11.3, 7.05, -11.45], 20, 0.12);
    addLine([11.3, 7.05, 3.45], [11.3, 7.05, -11.45], 20, 0.12);

    // 3. Side & Rear Gables
    addLine([-11.8, 10.2, 4.0], [-11.8, 15.2, -4.0], 14, 0.04);
    addLine([-11.8, 15.2, -4.0], [-11.8, 10.2, -12.0], 14, 0.04);
    addLine([11.8, 10.2, 4.0], [11.8, 15.2, -4.0], 14, 0.04);
    addLine([11.8, 15.2, -4.0], [11.8, 10.2, -12.0], 14, 0.04);
    addLine([-4.5, 10.2, -12.3], [0, 14.8, -12.3], 12, 0.04);
    addLine([0, 14.8, -12.3], [4.5, 10.2, -12.3], 12, 0.04);

    // 4. Porch Pillars & Garage
    addLine([-1.2, 4.0, 5.4], [-1.2, 6.9, 5.4], 8, 0);
    addLine([1.2, 4.0, 5.4], [1.2, 6.9, 5.4], 8, 0);
    addLine([11.0, 6.55, 0.45], [18.6, 6.55, 0.45], 12, 0.1);
    addLine([18.6, 6.55, 0.45], [18.6, 6.55, -7.2], 12, 0.1);

    return groups;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    channelPoints.forEach((pts, chIdx) => {
      const mesh = meshRefs.current[chIdx];
      if (!mesh) return;
      pts.forEach((p, i) => {
        dummy.position.set(...p);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    });
  }, [channelPoints]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    BLINK_CHANNELS.forEach((ch, idx) => {
      const mat = matRefs.current[idx];
      if (!mat) return;
      const wave = Math.max(0, Math.sin(t * 3.4 + ch.phase));
      const mult = 0.35 + Math.pow(wave, 1.5) * 2.2;
      mat.color.copy(baseColors[idx]).multiplyScalar(mult);
    });
  });

  return (
    <group name="MANSION_ALTERNATING_LIGHTS">
      {BLINK_CHANNELS.map((ch, idx) => (
        <instancedMesh
          key={ch.color}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          args={[undefined, undefined, channelPoints[idx].length]}
          frustumCulled={false}
        >
          <sphereGeometry args={[0.12, 6, 6]} />
          <meshBasicMaterial
            ref={(el) => {
              matRefs.current[idx] = el;
            }}
            color={ch.color}
            toneMapped={false}
          />
        </instancedMesh>
      ))}
    </group>
  );
}

// Festive Red Santa Hats (Kofia za Krismasi) placed playfully around the island!
function SantaHat({
  position,
  scale = 1,
  rotation = [0, 0, 0] as [number, number, number],
}: {
  position: [number, number, number];
  scale?: number;
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Fluffy White Fur Brim */}
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.38, 0.12, 10, 18]} />
        <meshStandardMaterial color="#f5f8fa" roughness={0.9} />
      </mesh>
      {/* Classic Red Cone Body */}
      <mesh position={[0, 0.52, 0]} rotation={[0.14, 0, -0.1]}>
        <coneGeometry args={[0.37, 0.92, 16]} />
        <meshStandardMaterial color="#c81d25" roughness={0.65} />
      </mesh>
      {/* White Pom-Pom Ball on Tip */}
      <mesh position={[-0.08, 0.96, 0.12]}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial color="#ffffff" roughness={0.88} />
      </mesh>
    </group>
  );
}

export function ChristmasSantaHats() {
  // Three.js Y-up coords: X = X_bl, Y = Z_bl, Z = -Y_bl
  return (
    <group name="CHRISTMAS_SANTA_HATS">
      {/* On the Snowman's head! */}
      <SantaHat position={[4.6, 5.2, 5.6]} scale={0.95} rotation={[0, 0.3, 0.12]} />
      {/* On the Front Entrance Stone Balustrade Piers */}
      <SantaHat position={[-3.6, 3.85, 6.2]} scale={0.85} rotation={[0, 0.4, -0.1]} />
      <SantaHat position={[3.6, 3.85, 6.2]} scale={0.85} rotation={[0, -0.4, 0.1]} />
      {/* On top of the Red & Green Vintage Christmas Cars */}
      <SantaHat position={[-7.4, 4.02, 12.0]} scale={1.15} rotation={[0, 0.5, 0.08]} />
      <SantaHat position={[7.6, 4.02, 10.5]} scale={1.15} rotation={[0, -0.6, -0.08]} />
      {/* On Santa's Sleigh Backrest */}
      <SantaHat position={[13.8, 4.25, 11.5]} scale={1.05} rotation={[0, 0.8, 0.15]} />
      {/* On the Welcome Signboard near the Dock */}
      <SantaHat position={[-3.4, 4.3, 24.5]} scale={0.9} rotation={[0, 0.2, -0.18]} />
    </group>
  );
}

// Creates a glossy 3D Foil Balloon Letter texture (M E R R Y   C H R I S T M A S)
function createFoilBalloonLetterTexture(
  letter: string,
  baseColor: string,
  highlightColor: string,
  darkColor: string
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    // Glossy 3D round foil balloon body
    const cx = size * 0.5;
    const cy = size * 0.46;
    const r = size * 0.41;

    const grad = ctx.createRadialGradient(
      cx - r * 0.35,
      cy - r * 0.38,
      r * 0.08,
      cx,
      cy,
      r * 1.08
    );
    grad.addColorStop(0, highlightColor);
    grad.addColorStop(0.45, baseColor);
    grad.addColorStop(1, darkColor);

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Foil balloon outer metallic rim highlight
    ctx.lineWidth = 5;
    ctx.strokeStyle = "rgba(255, 245, 190, 0.75)";
    ctx.stroke();

    // Balloon tie knot at bottom
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy + r - 2);
    ctx.lineTo(cx + 10, cy + r - 2);
    ctx.lineTo(cx + 15, cy + r + 14);
    ctx.lineTo(cx - 15, cy + r + 14);
    ctx.closePath();
    ctx.fillStyle = baseColor;
    ctx.fill();

    // Glossy specular shine arc
    ctx.beginPath();
    ctx.arc(cx - r * 0.3, cy - r * 0.3, r * 0.22, Math.PI * 0.9, Math.PI * 1.6);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.stroke();

    // Crisp bold 3D metallic letter in center
    ctx.font = "900 118px Outfit, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.55)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillText(letter, cx, cy + 5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const SKY_PHRASE = "MERRY CHRISTMAS";

export function FestiveSkyBalloons() {
  const letterRefs = useRef<Array<THREE.Group | null>>([]);
  const lanternRef = useRef<THREE.InstancedMesh>(null);

  const letterItems = useMemo(() => {
    const palettes = [
      { base: "#E60023", light: "#FF7588", dark: "#800013" }, // Vibrant Red
      { base: "#00A83F", light: "#5CF294", dark: "#004D1C" }, // Vibrant Green
      { base: "#E5A800", light: "#FFF078", dark: "#8C6200" }, // Foil Gold
    ];

    const chars = SKY_PHRASE.split("");
    const total = chars.length;
    return chars
      .map((ch, idx) => {
        if (ch === " ") return null;
        const offset = idx - (total - 1) / 2;
        const x = offset * 3.05;
        // Graceful celebratory arch high in the sky above the mansion!
        const archY = 23.5 + Math.cos((offset / (total * 0.5)) * 1.25) * 4.2;
        const z = -6.0 - Math.abs(offset) * 0.35;
        const pal = palettes[idx % palettes.length];
        return {
          char: ch,
          x,
          y: archY,
          z,
          phase: idx * 0.55,
          tex: createFoilBalloonLetterTexture(ch, pal.base, pal.light, pal.dark),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, []);

  // Warm glowing festive sky lanterns floating across the wider night sky so the sky feels magical & full!
  const lanternSeeds = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const ang = (i / 24) * Math.PI * 2;
        const rad = 28 + (i % 4) * 14;
        return {
          x: Math.cos(ang) * rad,
          y: 19 + (i % 6) * 5.2,
          z: Math.sin(ang) * rad - 8,
          phase: i * 0.9,
        };
      }),
    []
  );

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    letterItems.forEach((item, idx) => {
      const g = letterRefs.current[idx];
      if (!g) return;
      g.position.y = item.y + Math.sin(t * 1.6 + item.phase) * 0.55;
      g.position.x = item.x + Math.cos(t * 0.9 + item.phase) * 0.18;
    });

    if (lanternRef.current) {
      lanternSeeds.forEach((s, i) => {
        dummy.position.set(
          s.x + Math.sin(t * 0.4 + s.phase) * 2.2,
          s.y + Math.cos(t * 0.7 + s.phase) * 1.4,
          s.z + Math.cos(t * 0.35 + s.phase) * 2.0
        );
        dummy.scale.set(0.55, 0.78, 0.55);
        dummy.updateMatrix();
        lanternRef.current!.setMatrixAt(i, dummy.matrix);
      });
      lanternRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group name="FESTIVE_SKY_MERRY_CHRISTMAS">
      {/* Floating "MERRY CHRISTMAS" Foil Letter Balloons + Golden Strings */}
      {letterItems.map((item, idx) => (
        <group
          key={`${item.char}-${idx}`}
          ref={(el) => {
            letterRefs.current[idx] = el;
          }}
          position={[item.x, item.y, item.z]}
        >
          <sprite scale={[3.1, 3.1, 1]}>
            <spriteMaterial map={item.tex} transparent depthWrite={false} />
          </sprite>
          {/* Dangling golden balloon ribbon */}
          <mesh position={[0, -2.5, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 2.4, 5]} />
            <meshBasicMaterial color="#FFD700" transparent opacity={0.65} />
          </mesh>
        </group>
      ))}

      {/* Warm Glowing Sky Lanterns across the night sky */}
      <instancedMesh
        ref={lanternRef}
        args={[undefined, undefined, lanternSeeds.length]}
        frustumCulled={false}
      >
        <cylinderGeometry args={[0.6, 0.42, 1.1, 8]} />
        <meshBasicMaterial color="#ffae19" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
