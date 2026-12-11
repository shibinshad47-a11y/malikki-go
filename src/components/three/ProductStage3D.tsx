"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { RotateCw } from "lucide-react";
import { StudioEnvironment } from "./StudioEnvironment";
import { BottleModel, BottleViewPreset } from "./BottleModel";
import { PosterFallback } from "./PosterFallback";
import { usePerformanceProfile } from "@/hooks/usePerformanceProfile";
import { useSectionInView } from "@/hooks/useSectionInView";
import { useActiveCanvas } from "./CanvasCoordinator";

interface ProductStage3DProps {
  sectionId?: "hero" | "product";
  enableScrollRotation?: boolean;
  showAngleControls?: boolean;
  cameraZ?: number;
}

const ANGLE_PRESETS: { id: BottleViewPreset; label: string }[] = [
  { id: "front", label: "0° Front" },
  { id: "left", label: "90° Left" },
  { id: "back", label: "180° Back" },
  { id: "right", label: "270° Right" },
  { id: "top", label: "Top" },
  { id: "auto", label: "360° Spin" },
];

export default function ProductStage3D({
  sectionId = "product",
  enableScrollRotation = true,
  showAngleControls = true,
  cameraZ = 8.9,
}: ProductStage3DProps) {
  const profile = usePerformanceProfile();
  const [containerRef, inView] = useSectionInView("0px");
  const { isActiveCanvas, setSectionVisible } = useActiveCanvas(sectionId);
  const [sceneReady, setSceneReady] = useState(false);
  const [downgraded, setDowngraded] = useState(false);
  const [scrollRotation, setScrollRotation] = useState(0);
  const [viewPreset, setViewPreset] = useState<BottleViewPreset>("front");

  useEffect(() => {
    setSectionVisible(sectionId, inView);
  }, [inView, sectionId, setSectionVisible]);

  useEffect(() => {
    if (!enableScrollRotation || profile.reducedMotion) return;
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(
        -1,
        Math.min(
          1,
          (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) /
            window.innerHeight
        )
      );
      setScrollRotation(progress * 0.45);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [containerRef, enableScrollRotation, profile.reducedMotion]);

  const show3D = profile.ready && profile.canRender3D;

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full flex-col select-none"
    >
      <div className="canvas-touch-pan relative flex-1 min-h-0 w-full">
        {/* Exact Front View Poster Fallback */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
            show3D && sceneReady ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative h-[88%] w-[78%] max-w-[360px]">
            <PosterFallback
              src="/images/bottle-poster.webp"
              alt="MALIKKI JUICE 250 ml bottle"
              priority={sectionId === "hero"}
              enableTilt={!profile.reducedMotion}
              className="h-full w-full"
            />
          </div>
        </div>

        {show3D && (
          <div
            className={`h-full w-full transition-opacity duration-500 ${
              sceneReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <Canvas
              dpr={downgraded ? [1, 1.25] : [1, 2]}
              frameloop={isActiveCanvas ? "always" : "demand"}
              camera={{ position: [0, 0.05, cameraZ], fov: 39 }}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
              }}
              onCreated={() => {
                setSceneReady(true);
              }}
            >
              <Suspense fallback={null}>
                <StudioEnvironment
                  isMobile={profile.isMobile || downgraded}
                  onDowngradeQuality={() => setDowngraded(true)}
                  shadowY={-2.92}
                  warmIntensity={1.05}
                />
                <BottleModel
                  isMobile={profile.isMobile || downgraded}
                  reducedMotion={profile.reducedMotion}
                  scale={0.95}
                  position={[0, 0, 0]}
                  viewPreset={viewPreset}
                  scrollRotation={viewPreset === "front" ? scrollRotation : 0}
                  onUserDrag={() => {
                    if (viewPreset === "auto") {
                      setViewPreset("front");
                    }
                  }}
                />
              </Suspense>
            </Canvas>
          </div>
        )}
      </div>

      {/* 360° Angle Preset Bar */}
      {showAngleControls && (
        <div className="relative z-20 mt-2 flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {ANGLE_PRESETS.map((preset) => {
              const active = viewPreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setViewPreset(preset.id)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors ${
                    active
                      ? "border-mango bg-mango text-[#080808]"
                      : "border-gold/40 bg-[#080808]/80 text-white/80 hover:border-mango hover:text-mango"
                  }`}
                >
                  {preset.id === "auto" && <RotateCw className="h-3 w-3" />}
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] font-medium tracking-wide text-white/65">
            Drag horizontally to rotate 360° · Drag vertically for Top View
          </p>
        </div>
      )}
    </div>
  );
}
