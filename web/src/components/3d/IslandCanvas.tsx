"use client";

import { Component, Suspense, useEffect, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { ChristmasIslandModel } from "./ChristmasIslandModel";
import { RealisticPineForest } from "./RealisticPineForest";
import {
  ChimneySmoke,
  ChristmasSantaHats,
  FestiveSkyBalloons,
  FireplaceLight,
  MansionFestiveLights,
  Snowfall,
  WinterMoon,
} from "./ChristmasAnimations";
import { CameraController } from "@/components/camera/CameraController";
import { useAppStore } from "@/store/useAppStore";

class ModelErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; retryKey: number }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, retryKey: 0 };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    useAppStore.getState().setSceneLoaded(true);
    if (this.state.retryKey < 2) {
      window.setTimeout(() => {
        this.setState((s) => ({ hasError: false, retryKey: s.retryKey + 1 }));
      }, 2500);
    }
  }

  render() {
    if (this.state.hasError) return null;
    return <group key={this.state.retryKey}>{this.props.children}</group>;
  }
}

export function IslandCanvas() {
  const [webglOk, setWebglOk] = useState(true);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    try {
      const c = document.createElement("canvas");
      const gl =
        c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!webglOk) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#17283D] p-6 text-center text-[#F3F5F7]">
        <div className="max-w-md rounded-2xl border border-[#E8B85C]/40 bg-[#0e1b2b] p-6">
          <h2 className="text-xl font-bold text-[#E8B85C]">
            WebGL Unavailable
          </h2>
          <p className="mt-2 text-sm text-[#F3F5F7]/80">
            Your browser does not support 3D WebGL rendering. You can still
            create and share personalized Christmas wishes!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 h-full w-full bg-[#08111f]">
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? 1 : [1, 1.5]}
        camera={{ position: [42, 26, 48], fov: 44, near: 0.1, far: 420 }}
        gl={{
          antialias: !isMobile,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.96,
        }}
      >
        <color attach="background" args={["#0a192f"]} />
        <fogExp2 attach="fog" args={["#0d223d", 0.0022]} />

        {/* Starry Winter Night Sky & Glowing Full Moon */}
        <Stars
          radius={145}
          depth={65}
          count={isMobile ? 850 : 3500}
          factor={4.2}
          saturation={0.25}
          fade
          speed={0.45}
        />
        <WinterMoon />

        {/* Cinematic Moonlit Night + Warm Mansion Accent Lighting (GPU-lightweight on mobile!) */}
        <ambientLight intensity={isMobile ? 0.36 : 0.22} color="#7aa8e8" />
        <hemisphereLight args={["#6e98dc", "#111c2b", isMobile ? 0.48 : 0.34]} />
        <directionalLight
          position={[-35, 48, -40]}
          intensity={isMobile ? 1.08 : 0.95}
          color="#bed8ff"
          castShadow={!isMobile}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
          shadow-camera-left={-48}
          shadow-camera-right={48}
          shadow-camera-top={48}
          shadow-camera-bottom={-48}
          shadow-camera-near={5}
          shadow-camera-far={160}
        />

        {/* Single warm focal pointLight on mobile (vs 7 dynamic lights on desktop) for 60 FPS mobile GPU smoothness! */}
        <pointLight
          position={[0, 7.5, 8.5]}
          color="#ffcc6e"
          intensity={isMobile ? 18 : 14}
          distance={28}
          decay={2}
        />
        {!isMobile && (
          <>
            <pointLight
              position={[0, 6.2, 5.2]}
              color="#ffb84d"
              intensity={12}
              distance={22}
              decay={2}
            />
            <pointLight
              position={[11.5, 5.5, 12.5]}
              color="#ffd27d"
              intensity={8}
              distance={18}
              decay={2}
            />
            <pointLight
              position={[0, 14, 42]}
              color="#38bdf8"
              intensity={26}
              distance={68}
              decay={1.6}
            />
            <pointLight
              position={[-38, 14, -10]}
              color="#38bdf8"
              intensity={20}
              distance={62}
              decay={1.6}
            />
            <pointLight
              position={[38, 14, -10]}
              color="#38bdf8"
              intensity={20}
              distance={62}
              decay={1.6}
            />
          </>
        )}

        {/* 100% Local GPU Environment Lighting (frames={1} renders cubemap ONCE, never 6x per frame!) */}
        <Environment frames={1} resolution={32} environmentIntensity={0.5}>
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#a9c8ff"
            scale={30}
            position={[-20, 30, -20]}
          />
          <Lightformer
            form="circle"
            intensity={2.2}
            color="#ffcf77"
            scale={14}
            position={[0, 12, 18]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ModelErrorBoundary>
            <ChristmasIslandModel />
          </ModelErrorBoundary>
          <RealisticPineForest />
          <MansionFestiveLights />
          <ChristmasSantaHats />
          <FestiveSkyBalloons />
          <Snowfall count={isMobile ? 420 : 2800} />
          {!isMobile && <ChimneySmoke />}
          {!isMobile && <FireplaceLight />}
        </Suspense>

        <CameraController />
      </Canvas>
    </div>
  );
}
