"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { SITE_CONFIG } from "@/config/site";
import { useAppStore } from "@/store/useAppStore";

export function ChristmasIslandModel() {
  const { scene } = useGLTF(SITE_CONFIG.modelPath, "/draco/");
  const { gl, camera } = useThree();
  const setSceneLoaded = useAppStore((s) => s.setSceneLoaded);
  const reindeerRefs = useRef<THREE.Object3D[]>([]);
  const warmLightsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const redLightsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const greenLightsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const fireMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const oceanRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    reindeerRefs.current = [];
    warmLightsRef.current = [];
    redLightsRef.current = [];
    greenLightsRef.current = [];
    oceanRef.current = null;

    scene.traverse((child) => {
      // Hide old cone-based GLB trees so our AAA alpha-cutout leafy RealisticPineForest renders instead!
      if (
        child.name.startsWith("VEG_Pine_") ||
        child.name.startsWith("DECO_Grand_Tree_")
      ) {
        child.visible = false;
        return;
      }

      if (child.name.startsWith("REINDEER_0")) {
        reindeerRefs.current.push(child);
      }

      if ((child as THREE.Light).isLight) {
        const light = child as THREE.Light;
        // Normalize Blender Watt intensities for realistic warm cinematic Three.js lighting
        if ((light as THREE.PointLight).isPointLight) {
          const pl = light as THREE.PointLight;
          pl.intensity = Math.min(pl.intensity * 0.011, 4.8);
          pl.distance = 18;
          pl.decay = 2;
        } else if ((light as THREE.DirectionalLight).isDirectionalLight) {
          light.intensity = Math.min(light.intensity * 0.3, 0.55);
        }
      }

      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const isOcean = mesh.name.includes("Ocean") || mesh.name.includes("Foam");
        mesh.castShadow = !isOcean;
        mesh.receiveShadow = true;
        // Prevent mid-orbit GPU upload hitches when back-of-island meshes rotate into view!
        mesh.frustumCulled = false;

        if (mesh.name.includes("TERRAIN_Ocean")) {
          oceanRef.current = mesh;
        }

        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && mat.isMeshStandardMaterial) {
          const mname = (mat.name || "").toLowerCase();

          // Realistic crisp winter snow material polish
          if (mname.includes("snow")) {
            mat.roughness = 0.78;
            mat.metalness = 0.02;
            mat.envMapIntensity = 0.65;
            if (mat.normalMap) mat.normalScale.set(0.85, 0.85);
          }
          // Warm rich timber & wood planks polish
          else if (mname.includes("wood")) {
            mat.roughness = 0.62;
            mat.metalness = 0.04;
            mat.envMapIntensity = 0.75;
            if (mat.normalMap) mat.normalScale.set(1.15, 1.15);
          }
          // Rugged stone foundation, cliffs & cobblestone polish
          else if (mname.includes("stone") || mname.includes("cobble")) {
            mat.roughness = 0.84;
            mat.metalness = 0.02;
            mat.envMapIntensity = 0.55;
            if (mat.normalMap) mat.normalScale.set(1.25, 1.25);
          }
          // Permanent frozen coastal ice shelf & luminous moonlit winter ocean!
          else if (mesh.name.includes("Foam")) {
            mesh.position.y = 0.14;
            mesh.renderOrder = 2;
            mat.color.set("#e6f6ff");
            mat.emissive.set("#93d5ff");
            mat.emissiveIntensity = 0.65;
            mat.roughness = 0.16;
            mat.metalness = 0.12;
            mat.transparent = false;
            mat.opacity = 1.0;
            mat.depthWrite = true;
            mat.polygonOffset = true;
            mat.polygonOffsetFactor = -2;
            mat.polygonOffsetUnits = -2;
          } else if (mname.includes("winter_blue") || isOcean) {
            mat.color.set("#156599");
            mat.emissive.set("#0b3d66");
            mat.emissiveIntensity = 0.65;
            mat.roughness = 0.14;
            mat.metalness = 0.38;
            mat.envMapIntensity = 2.2;
          }
          // Warm glowing mansion windows
          else if (mname.includes("window_glass")) {
            mat.emissive.set("#ffae42");
            mat.emissiveIntensity = 1.9;
            mat.roughness = 0.12;
            mat.transparent = true;
            mat.opacity = 0.72;
          }
          // Glistening frozen roof icicles!
          else if (mname.includes("frozen_ice") || mname.includes("ice")) {
            mat.color.set("#d8f0ff");
            mat.roughness = 0.05;
            mat.metalness = 0.18;
            mat.transparent = true;
            mat.opacity = 0.84;
            mat.envMapIntensity = 1.9;
            mat.emissive.set("#6cb8ff");
            mat.emissiveIntensity = 0.22;
          }
          // Exterior string lights & bulbs (Warm Gold, Ruby Red, Emerald Green)
          else if (mname.includes("stringlight_green")) {
            mat.emissive.set("#22e568");
            mat.emissiveIntensity = 2.8;
            greenLightsRef.current.push(mat);
          } else if (mname.includes("ornament_red_glow")) {
            mat.emissive.set("#ff2432");
            mat.emissiveIntensity = 2.6;
            redLightsRef.current.push(mat);
          } else if (mname.includes("stringlight") || mname.includes("warm_bulb") || mname.includes("lantern")) {
            mat.emissive.set("#ffd166");
            mat.emissiveIntensity = 3.0;
            warmLightsRef.current.push(mat);
          }
          // Fireplace glow
          else if (mname.includes("fire_glow")) {
            mat.emissive.set("#ff6b1a");
            mat.emissiveIntensity = 3.6;
            fireMatRef.current = mat;
          }
          // Glossy vintage Christmas cars & chrome
          else if (mname.includes("car_red") || mname.includes("car_green") || mname.includes("car_cream")) {
            mat.roughness = 0.16;
            mat.metalness = 0.42;
            mat.envMapIntensity = 1.3;
          } else if (mname.includes("chrome") || mname.includes("gold")) {
            mat.roughness = 0.14;
            mat.metalness = 0.88;
            mat.envMapIntensity = 1.4;
          }
          mat.needsUpdate = true;
        }
      }
    });

    // Pre-compile all shaders & upload textures before hiding loading screen so 360° orbit never stutters!
    try {
      gl.compile(scene, camera);
    } catch {
      // Safe fallback
    }

    setSceneLoaded(true);
  }, [scene, gl, camera, setSceneLoaded]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Staggered sparkling Christmas lights (Warm Gold + Ruby Red + Emerald Green)
    const warmPulse = 2.5 + Math.sin(t * 3.4) * 0.85;
    const redPulse = 2.2 + Math.sin(t * 4.1 + 2.1) * 0.9;
    const greenPulse = 2.2 + Math.sin(t * 3.8 + 4.2) * 0.9;
    warmLightsRef.current.forEach((m) => (m.emissiveIntensity = warmPulse));
    redLightsRef.current.forEach((m) => (m.emissiveIntensity = redPulse));
    greenLightsRef.current.forEach((m) => (m.emissiveIntensity = greenPulse));
    // Cozy fireplace pulse
    if (fireMatRef.current) {
      fireMatRef.current.emissiveIntensity = 3.2 + Math.sin(t * 9.5) * 0.85;
    }
    // Subtle breathing / bobbing on reindeer team
    reindeerRefs.current.forEach((rd, idx) => {
      rd.position.y += Math.sin(t * 2.1 + idx * 1.3) * 0.0005;
    });
    // Gentle ocean swell kept strictly below the frozen shoreline ice shelf (no z-fighting!)
    if (oceanRef.current) {
      oceanRef.current.position.y = -0.06 + Math.sin(t * 0.7) * 0.03;
    }
  });

  return <primitive object={scene} />;
}

useGLTF.preload(SITE_CONFIG.modelPath, "/draco/");
