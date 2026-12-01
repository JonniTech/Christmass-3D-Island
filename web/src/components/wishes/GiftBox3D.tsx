"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AnimatedGiftMesh({ isOpening }: { isOpening: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);
  const openProgress = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rootRef.current) {
      rootRef.current.rotation.y += delta * (isOpening ? 3.2 : 0.95);
      rootRef.current.position.y = Math.sin(t * 2.8) * 0.14;
      if (!isOpening) {
        // Playful gentle wobble inviting click
        rootRef.current.rotation.z = Math.sin(t * 4.2) * 0.05;
      }
    }

    if (isOpening && lidRef.current) {
      openProgress.current = Math.min(1, openProgress.current + delta * 1.9);
      const p = openProgress.current;
      // 3D lid pops upward, tilts back, and spins!
      lidRef.current.position.y = 0.88 + p * 2.4;
      lidRef.current.rotation.x = -p * 1.45;
      lidRef.current.rotation.z = p * 0.75;
      if (glowRef.current) {
        glowRef.current.intensity = 4 + p * 24;
      }
    }
  });

  return (
    <group ref={rootRef}>
      {/* Golden light bursting out from inside the gift box */}
      <pointLight
        ref={glowRef}
        position={[0, 0.5, 0]}
        color="#ffd166"
        intensity={3}
        distance={8}
      />

      {/* Gift Box Base (Rich Christmas Crimson Red Velvet) */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[1.65, 1.5, 1.65]} />
        <meshStandardMaterial
          color="#b91c1c"
          roughness={0.32}
          metalness={0.18}
        />
      </mesh>

      {/* Crossed Metallic Gold Ribbons on Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.7, 1.52, 0.34]} />
        <meshStandardMaterial
          color="#f0c14b"
          emissive="#c48a12"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.34, 1.52, 1.7]} />
        <meshStandardMaterial
          color="#f0c14b"
          emissive="#c48a12"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.82}
        />
      </mesh>

      {/* Separate 3D Animated Lid + Sculpted Gold Bow */}
      <group ref={lidRef} position={[0, 0.88, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.82, 0.34, 1.82]} />
          <meshStandardMaterial
            color="#dc2626"
            roughness={0.28}
            metalness={0.22}
          />
        </mesh>
        {/* Lid Gold Ribbon Cross */}
        <mesh>
          <boxGeometry args={[1.86, 0.36, 0.36]} />
          <meshStandardMaterial
            color="#f5c956"
            emissive="#c48a12"
            emissiveIntensity={0.35}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[0.36, 0.36, 1.86]} />
          <meshStandardMaterial
            color="#f5c956"
            emissive="#c48a12"
            emissiveIntensity={0.35}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>
        {/* Sculpted 3D Bow Loops on Top */}
        <mesh position={[-0.3, 0.34, 0]} rotation={[0, 0, 0.48]}>
          <torusGeometry args={[0.28, 0.085, 12, 24]} />
          <meshStandardMaterial
            color="#ffd166"
            emissive="#d99a1e"
            emissiveIntensity={0.4}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>
        <mesh position={[0.3, 0.34, 0]} rotation={[0, 0, -0.48]}>
          <torusGeometry args={[0.28, 0.085, 12, 24]} />
          <meshStandardMaterial
            color="#ffd166"
            emissive="#d99a1e"
            emissiveIntensity={0.4}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <sphereGeometry args={[0.16, 14, 14]} />
          <meshStandardMaterial
            color="#ffe066"
            roughness={0.16}
            metalness={0.88}
          />
        </mesh>
      </group>
    </group>
  );
}

export function GiftBox3D({
  isOpening,
  onClick,
}: {
  isOpening: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label="Fungua Zawadi Yako ya 3D"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
      className="mx-auto h-36 w-36 cursor-pointer transition-transform hover:scale-105 sm:h-56 sm:w-56"
    >
      <Canvas
        camera={{ position: [0, 1.3, 4.3], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.8} color="#fff5e0" />
        <pointLight position={[-4, 3, 3]} intensity={1.2} color="#ff4d5a" />
        <AnimatedGiftMesh isOpening={isOpening} />
      </Canvas>
    </div>
  );
}
