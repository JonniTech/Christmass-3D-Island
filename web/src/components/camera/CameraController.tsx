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
  const orbitAngleRef = useRef(0);
  const prevModeRef = useRef(mode);
  const desiredPos = useRef(new THREE.Vector3(...cameraTargetPos));
  const desiredTarget = useRef(new THREE.Vector3(...cameraLookAt));
  const landingLookAt = useRef(new THREE.Vector3(1, 6, 0));

  // Keep FOV responsive so portrait phone screens frame the whole island cleanly
  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;
    if (persp.isPerspectiveCamera) {
      persp.fov = isMobile ? 54 : 44;
      persp.updateProjectionMatrix();
    }
  }, [camera, isMobile]);

  // Sync OrbitControls target cleanly when switching out of landing auto-orbit into manual 3D explore
  useEffect(() => {
    if (prevModeRef.current === "landing" && mode !== "landing" && controlsRef.current) {
      controlsRef.current.target.set(1, isMobile ? 6.5 : 5.5, 0);
      controlsRef.current.update();
    }
    prevModeRef.current = mode;
  }, [mode, isMobile]);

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

  useFrame((_, delta) => {
    // Clamp delta so even if a background tab or GC pause occurs, the camera NEVER jumps or stutters!
    const safeDelta = Math.min(delta, 0.05);

    // Silky-smooth 60 FPS landing orbit (bypasses OrbitControls damping conflicts completely!)
    if (mode === "landing") {
      orbitAngleRef.current += safeDelta * 0.14;
      const t = orbitAngleRef.current;
      const radius = isMobile ? 84 : 56;
      const baseY = isMobile ? 33 : 24;
      camera.position.set(
        Math.sin(t) * radius + 2,
        baseY + Math.sin(t * 0.5) * 2.5,
        Math.cos(t) * radius
      );
      landingLookAt.current.set(1, isMobile ? 6.5 : 5.5, 0);
      camera.lookAt(landingLookAt.current);
      return;
    }

    const controls = controlsRef.current;
    if (!controls) return;

    // Smooth transition to chosen preset
    if (isTransitioning.current) {
      const step = Math.min(1, safeDelta * 3.5);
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
      enableDamping={mode !== "landing"}
      dampingFactor={0.07}
      rotateSpeed={isMobile ? 0.8 : 0.95}
      zoomSpeed={1.1}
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
