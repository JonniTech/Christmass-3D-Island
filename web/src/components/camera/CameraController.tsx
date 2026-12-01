"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { useAppStore } from "@/store/useAppStore";

export function CameraController() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();
  const isMobile = size.width < 768;

  const mode = useAppStore((s) => s.mode);
  const cameraTargetPos = useAppStore((s) => s.cameraTargetPos);
  const cameraLookAt = useAppStore((s) => s.cameraLookAt);
  const cameraTransitionId = useAppStore((s) => s.cameraTransitionId);

  const isTransitioning = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...cameraTargetPos));
  const desiredTarget = useRef(new THREE.Vector3(...cameraLookAt));

  // Keep FOV responsive so portrait phone screens frame the whole island cleanly
  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    if (persp.isPerspectiveCamera) {
      persp.fov = isMobile ? 54 : 44;
      persp.updateProjectionMatrix();
    }
  }, [camera, isMobile]);

  useEffect(() => {
    const tgt = new THREE.Vector3(...cameraLookAt);
    const pos = new THREE.Vector3(...cameraTargetPos);

    // On mobile portrait screens, automatically zoom out camera presets by 1.48x so the whole island/mansion fits!
    if (isMobile) {
      const offset = pos.clone().sub(tgt).multiplyScalar(1.48);
      offset.y = Math.max(offset.y, 8);
      desiredPos.current.copy(tgt).add(offset);
    } else {
      desiredPos.current.copy(pos);
    }
    desiredTarget.current.copy(tgt);
    isTransitioning.current = true;
  }, [cameraTargetPos, cameraLookAt, cameraTransitionId, isMobile]);

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    // Gentle cinematic orbit on landing screen (auto zoomed-out on mobile!)
    if (mode === "landing") {
      const t = state.clock.elapsedTime * 0.12;
      const radius = isMobile ? 84 : 56;
      const baseY = isMobile ? 33 : 24;
      camera.position.x = Math.sin(t) * radius + 2;
      camera.position.z = Math.cos(t) * radius;
      camera.position.y = baseY + Math.sin(t * 0.5) * 3;
      controls.target.set(1, isMobile ? 6.5 : 5.5, 0);
      controls.update();
      return;
    }

    // Smooth transition to chosen preset
    if (isTransitioning.current) {
      const step = Math.min(1, delta * 3.5);
      camera.position.lerp(desiredPos.current, step);
      controls.target.lerp(desiredTarget.current, step);
      controls.update();

      if (
        camera.position.distanceTo(desiredPos.current) < 0.2 &&
        controls.target.distanceTo(desiredTarget.current) < 0.2
      ) {
        isTransitioning.current = false;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.09}
      rotateSpeed={0.95}
      zoomSpeed={1.15}
      enabled={mode !== "landing"}
      minDistance={isMobile ? 14 : 10}
      maxDistance={isMobile ? 135 : 95}
      maxPolarAngle={Math.PI * 0.47}
      minPolarAngle={0.15}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}
