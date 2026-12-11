"use client";

import React from "react";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";

interface StudioEnvironmentProps {
  isMobile: boolean;
  onDowngradeQuality?: () => void;
  shadowY?: number;
  warmIntensity?: number;
}

export function StudioEnvironment({
  isMobile,
  onDowngradeQuality,
  shadowY = -2.05,
  warmIntensity = 1.25,
}: StudioEnvironmentProps) {
  return (
    <>
      <PerformanceMonitor
        onDecline={() => {
          onDowngradeQuality?.();
        }}
      />

      <ambientLight intensity={0.48} color="#FFF3D6" />
      <directionalLight
        position={[4.5, 6.2, 5]}
        intensity={2.4 * warmIntensity}
        color="#FFE29E"
      />
      <directionalLight
        position={[-4.5, 3.5, -2.5]}
        intensity={1.6}
        color="#FFAE18"
      />
      <pointLight
        position={[0, 1.5, 4]}
        intensity={1.8 * warmIntensity}
        distance={14}
        color="#FFF5DC"
      />
      <spotLight
        position={[2.5, 6, -4]}
        angle={0.45}
        penumbra={0.75}
        intensity={2.8}
        color="#FFCA4B"
      />

      <Environment resolution={isMobile ? 128 : 256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFF7E2"
          position={[4, 2, 3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[3, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFBC33"
          position={[-4.5, 1.5, 2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[2.5, 7, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.0}
          color="#FFE399"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#FFFFFF"
          position={[0, 0.5, -5]}
          scale={[7, 6, 1]}
        />
      </Environment>

      {!isMobile && (
        <ContactShadows
          position={[0, shadowY, 0]}
          opacity={0.45}
          scale={8.5}
          blur={2.2}
          far={4.5}
          color="#1A1000"
        />
      )}
    </>
  );
}
