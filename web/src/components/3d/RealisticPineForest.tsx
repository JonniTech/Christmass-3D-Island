"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Generates a crisp 512x512 real evergreen pine-needle bough texture with alpha transparency + frosty snow tips
function createPineNeedleTexture(snowy = true): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    ctx.strokeStyle = "#3d2616";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.96);
    ctx.lineTo(size * 0.5, size * 0.1);
    ctx.stroke();

    const drawNeedleCluster = (
      ox: number,
      oy: number,
      angle: number,
      length: number,
      spread: number
    ) => {
      const needleCount = Math.floor(length * 0.65);
      for (let i = 0; i < needleCount; i++) {
        const t = i / needleCount;
        const bx = ox + Math.cos(angle) * (length * t);
        const by = oy + Math.sin(angle) * (length * t);

        for (const side of [-1, 1]) {
          const nAngle =
            angle +
            side * (0.45 + Math.random() * spread) +
            (Math.random() - 0.5) * 0.15;
          const nLen = (34 + Math.random() * 28) * (1 - t * 0.45);
          const nx = bx + Math.cos(nAngle) * nLen;
          const ny = by + Math.sin(nAngle) * nLen;

          const r = 10 + Math.floor(Math.random() * 18);
          const g = 58 + Math.floor(Math.random() * 52);
          const b = 30 + Math.floor(Math.random() * 26);

          ctx.strokeStyle = `rgb(${r},${g},${b})`;
          ctx.lineWidth = 2.6 + Math.random() * 1.4;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(nx, ny);
          ctx.stroke();

          if (snowy && t > 0.45 && Math.random() > 0.52) {
            ctx.strokeStyle = "rgba(242, 248, 255, 0.85)";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(bx + (nx - bx) * 0.55, by + (ny - by) * 0.55);
            ctx.lineTo(nx, ny);
            ctx.stroke();
          }
        }
      }
    };

    drawNeedleCluster(size * 0.5, size * 0.92, -Math.PI / 2, size * 0.82, 0.5);

    for (let k = 0; k < 7; k++) {
      const frac = k / 7;
      const sy = size * (0.86 - frac * 0.65);
      const branchLen = size * (0.38 - frac * 0.24);
      drawNeedleCluster(size * 0.5, sy, -Math.PI / 2 - 0.68, branchLen, 0.42);
      drawNeedleCluster(size * 0.5, sy, -Math.PI / 2 + 0.68, branchLen, 0.42);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function getGroundY(x: number, zThree: number): number {
  const yBl = -zThree;
  if (x >= -14.5 && x <= 21.5 && yBl >= -4.5 && yBl <= 14.0) {
    return 2.6;
  }
  let y = 2.55;
  if (yBl > 14.0) {
    y = 2.6 + 0.14 * (yBl - 14.0) + 0.35 * Math.sin(x * 0.22);
  } else if (yBl < -4.5) {
    y = Math.max(1.95, 2.58 - 0.025 * (-4.5 - yBl));
  }
  y += 0.09 * Math.sin(x * 0.45) * Math.cos(yBl * 0.45);
  return y;
}

const ALL_TREES: Array<{ x: number; z: number; s: number; isGrand?: boolean }> = [
  { x: 0, z: 10.5, s: 1.08, isGrand: true },
  { x: -26.0, z: -12.0, s: 1.35 },
  { x: -29.5, z: -4.0, s: 1.45 },
  { x: -27.0, z: 4.5, s: 1.25 },
  { x: -22.0, z: 12.5, s: 1.15 },
  { x: -21.5, z: -17.5, s: 1.4 },
  { x: -15.0, z: 18.5, s: 1.1 },
  { x: -24.0, z: -2.0, s: 1.15 },
  { x: -19.5, z: 16.0, s: 1.05 },
  { x: -14.0, z: -21.0, s: 1.5 },
  { x: -6.0, z: -23.0, s: 1.55 },
  { x: 2.0, z: -24.0, s: 1.45 },
  { x: 10.5, z: -23.0, s: 1.6 },
  { x: 18.5, z: -20.5, s: 1.4 },
  { x: 25.0, z: -16.5, s: 1.3 },
  { x: -1.5, z: -19.5, s: 1.2 },
  { x: 14.5, z: -18.5, s: 1.25 },
  { x: 28.5, z: -10.0, s: 1.35 },
  { x: 29.0, z: 6.0, s: 1.2 },
  { x: 25.5, z: 13.5, s: 1.15 },
  { x: 20.5, z: 19.5, s: 1.1 },
  { x: 11.0, z: 21.5, s: 1.05 },
  { x: 26.0, z: -5.5, s: 1.15 },
];

const TREE_LIGHT_CHANNELS = [
  { color: "#FF1A2B", phase: 0 },
  { color: "#FFD700", phase: Math.PI * 0.5 },
  { color: "#00E050", phase: Math.PI },
  { color: "#FFFFFF", phase: Math.PI * 1.5 },
];

// Ultra-fast 60 FPS GPU-Instanced Leafy Pine Forest with 4-channel ALTERNATING multicolor blinking lights on EVERY tree!
export function RealisticPineForest() {
  const snowyLeafTex = useMemo(() => createPineNeedleTexture(true), []);

  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const frondRef = useRef<THREE.InstancedMesh>(null);
  const lightRefs = useRef<Array<THREE.InstancedMesh | null>>([]);
  const lightMatRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);
  const starsRef = useRef<THREE.InstancedMesh>(null);

  const { trunkMatrices, frondMatrices, lightChannels, starMatrices } = useMemo(() => {
    const tMats: THREE.Matrix4[] = [];
    const fMats: THREE.Matrix4[] = [];
    const lChans: Array<THREE.Matrix4[]> = [[], [], [], []];
    const sMats: THREE.Matrix4[] = [];

    const dummy = new THREE.Object3D();

    ALL_TREES.forEach((tree, tIdx) => {
      const baseY = getGroundY(tree.x, tree.z) - 0.1;
      const scale = tree.s;
      const isGrand = Boolean(tree.isGrand);
      const tiers = isGrand ? 7 : 5;
      const trunkH = (isGrand ? 8.2 : 6.4) * scale;

      dummy.position.set(tree.x, baseY + trunkH / 2, tree.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(scale, trunkH, scale);
      dummy.updateMatrix();
      tMats.push(dummy.matrix.clone());

      for (let t = 0; t < tiers; t++) {
        const frac = t / tiers;
        const y = baseY + (1.3 + frac * (isGrand ? 6.5 : 4.9)) * scale;
        const count = isGrand ? Math.max(6, 12 - t) : Math.max(4, 8 - t);
        const radius = (isGrand ? 2.9 : 2.1) * (1 - frac * 0.72) * scale;
        const cardW = radius * 1.18;
        const cardH = radius * 1.25;

        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + t * 0.55 + tIdx * 0.3;
          const fx = tree.x + Math.sin(ang) * (radius * 0.5);
          const fz = tree.z + Math.cos(ang) * (radius * 0.5);

          dummy.position.set(fx, y, fz);
          dummy.rotation.set(0.56 + frac * 0.12, ang, 0);
          dummy.scale.set(cardW, cardH, 1);
          dummy.updateMatrix();
          fMats.push(dummy.matrix.clone());

          dummy.position.set(fx, y + 0.14 * scale, fz);
          dummy.rotation.set(0.32, ang + 0.35, 0.36);
          dummy.scale.set(cardW * 0.85, cardH * 0.85, 1);
          dummy.updateMatrix();
          fMats.push(dummy.matrix.clone());

          // Alternating multicolor blinking lights sitting directly ON the green pine branches!
          if (isGrand || i % 2 === 0) {
            const lx = tree.x + Math.sin(ang) * (radius * 0.54);
            const lz = tree.z + Math.cos(ang) * (radius * 0.54);
            dummy.position.set(lx, y - 0.05, lz);
            dummy.rotation.set(0, 0, 0);
            const bulbS = isGrand ? 0.095 : 0.07 * scale;
            dummy.scale.setScalar(bulbS);
            dummy.updateMatrix();
            lChans[(i + t + tIdx) % 4].push(dummy.matrix.clone());
          }
        }
      }

      const topY = baseY + trunkH + 0.3 * scale;
      for (let c = 0; c < 2; c++) {
        dummy.position.set(tree.x, topY, tree.z);
        dummy.rotation.set(0, (Math.PI / 2) * c, 0);
        dummy.scale.set(1.4 * scale, 1.9 * scale, 1);
        dummy.updateMatrix();
        fMats.push(dummy.matrix.clone());
      }

      dummy.position.set(
        tree.x,
        baseY + trunkH + (isGrand ? 1.35 : 1.05 * scale),
        tree.z
      );
      dummy.rotation.set(0, tIdx * 0.5, 0);
      dummy.scale.setScalar(isGrand ? 0.55 : 0.28 * scale);
      dummy.updateMatrix();
      sMats.push(dummy.matrix.clone());
    });

    return {
      trunkMatrices: tMats,
      frondMatrices: fMats,
      lightChannels: lChans,
      starMatrices: sMats,
    };
  }, []);

  useEffect(() => {
    if (trunkRef.current) {
      trunkMatrices.forEach((m, i) => trunkRef.current!.setMatrixAt(i, m));
      trunkRef.current.instanceMatrix.needsUpdate = true;
    }
    if (frondRef.current) {
      frondMatrices.forEach((m, i) => frondRef.current!.setMatrixAt(i, m));
      frondRef.current.instanceMatrix.needsUpdate = true;
    }
    lightChannels.forEach((mats, chIdx) => {
      const mesh = lightRefs.current[chIdx];
      if (!mesh) return;
      mats.forEach((m, i) => mesh.setMatrixAt(i, m));
      mesh.instanceMatrix.needsUpdate = true;
    });
    if (starsRef.current) {
      starMatrices.forEach((m, i) => starsRef.current!.setMatrixAt(i, m));
      starsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [trunkMatrices, frondMatrices, lightChannels, starMatrices]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    TREE_LIGHT_CHANNELS.forEach((ch, idx) => {
      const mat = lightMatRefs.current[idx];
      if (!mat) return;
      // Alternating chase blink across Gold -> Red -> Green -> Blue!
      const wave = Math.max(0, Math.sin(t * 3.6 + ch.phase));
      mat.emissiveIntensity = 0.25 + Math.pow(wave, 1.5) * 3.8;
    });
  });

  return (
    <group name="REALISTIC_LEAFY_PINE_FOREST">
      <instancedMesh
        ref={trunkRef}
        args={[undefined, undefined, trunkMatrices.length]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.08, 0.32, 1, 7]} />
        <meshStandardMaterial color="#4a3121" roughness={0.92} />
      </instancedMesh>

      <instancedMesh
        ref={frondRef}
        args={[undefined, undefined, frondMatrices.length]}
        castShadow
        receiveShadow
      >
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial
          map={snowyLeafTex}
          alphaTest={0.32}
          transparent
          side={THREE.DoubleSide}
          roughness={0.78}
          metalness={0.02}
        />
      </instancedMesh>

      {/* 4 Alternating Multicolor Blinking Light Channels across ALL 23 trees */}
      {TREE_LIGHT_CHANNELS.map((ch, idx) => (
        <instancedMesh
          key={ch.color}
          ref={(el) => {
            lightRefs.current[idx] = el;
          }}
          args={[undefined, undefined, lightChannels[idx].length]}
        >
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial
            ref={(el) => {
              lightMatRefs.current[idx] = el;
            }}
            color={ch.color}
            emissive={ch.color}
            emissiveIntensity={2.6}
            toneMapped={false}
          />
        </instancedMesh>
      ))}

      <instancedMesh
        ref={starsRef}
        args={[undefined, undefined, starMatrices.length]}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#ffe066"
          emissive="#ffbe33"
          emissiveIntensity={3.2}
          roughness={0.15}
          metalness={0.8}
          toneMapped={false}
        />
      </instancedMesh>
    </group>
  );
}
