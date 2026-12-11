"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { createCondensationBumpMap } from "./proceduralTextures";

export type BottleViewPreset = "front" | "left" | "back" | "right" | "top" | "auto";

interface BottleModelProps {
  isMobile: boolean;
  reducedMotion?: boolean;
  scale?: number;
  position?: [number, number, number];
  viewPreset?: BottleViewPreset;
  scrollRotation?: number;
  onUserDrag?: () => void;
}

/**
 * Exact 250 ml bottle outer silhouette extracted from the user's turnaround sheet:
 * Diameter = 1.80 (r = 0.90), Total Height = 5.60 (y = -2.80 .. +2.80), ratio 1 : 3.11
 */
function createOuterProfilePoints(): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.0, -2.8),
    new THREE.Vector2(0.56, -2.8),
    new THREE.Vector2(0.78, -2.74),
    new THREE.Vector2(0.86, -2.62),
    new THREE.Vector2(0.895, -2.45),
    new THREE.Vector2(0.9, -2.32),
    new THREE.Vector2(0.9, 1.29),
    new THREE.Vector2(0.875, 1.44),
    new THREE.Vector2(0.81, 1.62),
    new THREE.Vector2(0.7, 1.8),
    new THREE.Vector2(0.59, 1.96),
    new THREE.Vector2(0.54, 2.04),
    new THREE.Vector2(0.54, 2.16),
    new THREE.Vector2(0.58, 2.2),
    new THREE.Vector2(0.54, 2.24),
  ];
}

/**
 * Inner mango juice core filling up to the exact headspace line (y = +1.84),
 * leaving the clear transparent PET neck air gap above it just like the turnaround sheet.
 */
function createLiquidProfilePoints(): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.0, -2.73),
    new THREE.Vector2(0.74, -2.7),
    new THREE.Vector2(0.84, -2.55),
    new THREE.Vector2(0.875, -2.34),
    new THREE.Vector2(0.875, 1.29),
    new THREE.Vector2(0.845, 1.44),
    new THREE.Vector2(0.775, 1.62),
    new THREE.Vector2(0.66, 1.78),
    new THREE.Vector2(0.61, 1.84),
    new THREE.Vector2(0.0, 1.84),
  ];
}

const PRESET_ANGLES: Record<Exclude<BottleViewPreset, "auto">, { yaw: number; pitch: number }> = {
  front: { yaw: 0, pitch: 0 },
  left: { yaw: Math.PI / 2, pitch: 0 },
  back: { yaw: Math.PI, pitch: 0 },
  right: { yaw: -Math.PI / 2, pitch: 0 },
  top: { yaw: 0, pitch: Math.PI * 0.44 },
};

export function BottleModel({
  isMobile,
  reducedMotion = false,
  scale = 1,
  position = [0, 0, 0],
  viewPreset = "front",
  scrollRotation = 0,
  onUserDrag,
}: BottleModelProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const ribsRef = useRef<THREE.InstancedMesh | null>(null);
  const [hovered, setHovered] = useState(false);

  const [frontLabelTex, backLabelTex, juiceBodyTex, capTopTex] = useTexture([
    "/bottle-exact/label-front.png",
    "/bottle-exact/label-back.png",
    "/bottle-exact/juice-body.png",
    "/bottle-exact/cap-top.png",
  ]);

  useEffect(() => {
    frontLabelTex.colorSpace = THREE.SRGBColorSpace;
    frontLabelTex.anisotropy = 16;
    backLabelTex.colorSpace = THREE.SRGBColorSpace;
    backLabelTex.anisotropy = 16;
    juiceBodyTex.colorSpace = THREE.SRGBColorSpace;
    juiceBodyTex.wrapS = THREE.RepeatWrapping;
    juiceBodyTex.anisotropy = 16;
    capTopTex.colorSpace = THREE.SRGBColorSpace;
    capTopTex.anisotropy = 16;
  }, [frontLabelTex, backLabelTex, juiceBodyTex, capTopTex]);

  const condensationMap = useMemo(() => createCondensationBumpMap(), []);

  const dragState = useRef({
    active: false,
    startX: 0,
    startY: 0,
    targetYaw: 0,
    targetPitch: 0,
    currentYaw: 0,
    currentPitch: 0,
    autoSpinOffset: 0,
  });

  // Sync preset changes smoothly
  useEffect(() => {
    if (viewPreset !== "auto") {
      const target = PRESET_ANGLES[viewPreset];
      dragState.current.targetYaw = target.yaw;
      dragState.current.targetPitch = target.pitch;
      dragState.current.autoSpinOffset = 0;
    }
  }, [viewPreset]);

  const outerGeo = useMemo(
    () => new THREE.LatheGeometry(createOuterProfilePoints(), isMobile ? 40 : 72),
    [isMobile]
  );

  const liquidGeo = useMemo(
    () => new THREE.LatheGeometry(createLiquidProfilePoints(), isMobile ? 36 : 64),
    [isMobile]
  );

  // Curved front label (0 deg) & back label (180 deg) matching exact 95 deg cylindrical arc
  const { frontLabelGeo, backLabelGeo } = useMemo(() => {
    const thetaLength = (95 * Math.PI) / 180;
    const height = 3.58;
    const r = 0.906;
    const segs = isMobile ? 32 : 56;
    return {
      frontLabelGeo: new THREE.CylinderGeometry(
        r,
        r,
        height,
        segs,
        1,
        true,
        -thetaLength / 2,
        thetaLength
      ),
      backLabelGeo: new THREE.CylinderGeometry(
        r,
        r,
        height,
        segs,
        1,
        true,
        Math.PI - thetaLength / 2,
        thetaLength
      ),
    };
  }, [isMobile]);

  const ribCount = 48;
  useEffect(() => {
    const inst = ribsRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < ribCount; i++) {
      const angle = (i / ribCount) * Math.PI * 2;
      const radius = 0.586;
      dummy.position.set(
        Math.sin(angle) * radius,
        2.53,
        Math.cos(angle) * radius
      );
      dummy.rotation.set(0, angle, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
  }, [ribCount]);

  useEffect(() => {
    return () => {
      outerGeo.dispose();
      liquidGeo.dispose();
      frontLabelGeo.dispose();
      backLabelGeo.dispose();
      condensationMap.dispose();
    };
  }, [outerGeo, liquidGeo, frontLabelGeo, backLabelGeo, condensationMap]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const dt = Math.min(delta, 0.05);
    const d = dragState.current;

    if (viewPreset === "auto" && !d.active && !reducedMotion) {
      d.autoSpinOffset += dt * 0.65;
    }

    const desiredYaw = d.targetYaw + d.autoSpinOffset + scrollRotation;
    const desiredPitch = d.targetPitch;

    d.currentYaw = THREE.MathUtils.lerp(d.currentYaw, desiredYaw, dt * 8);
    d.currentPitch = THREE.MathUtils.lerp(d.currentPitch, desiredPitch, dt * 8);

    group.rotation.y = d.currentYaw;
    group.rotation.x = d.currentPitch;

    const floatY =
      !reducedMotion && !d.active
        ? Math.sin(state.clock.elapsedTime * 1.15) * 0.04
        : 0;
    const hoverLift = hovered && !d.active ? 0.035 : 0;
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      position[1] + floatY + hoverLift,
      dt * 6
    );
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    dragState.current.active = true;
    dragState.current.startX = e.clientX;
    dragState.current.startY = e.clientY;
    onUserDrag?.();
    (e.target as HTMLElement | null)?.setPointerCapture?.(e.pointerId);
    document.body.style.cursor = "grabbing";
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (!dragState.current.active) return;
    e.stopPropagation();
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    dragState.current.startX = e.clientX;
    dragState.current.startY = e.clientY;
    dragState.current.targetYaw += dx * 0.012;
    dragState.current.targetPitch = THREE.MathUtils.clamp(
      dragState.current.targetPitch + dy * 0.008,
      -0.35,
      Math.PI * 0.46
    );
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    document.body.style.cursor = hovered ? "grab" : "auto";
  };

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        if (!dragState.current.active) {
          document.body.style.cursor = "grab";
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        dragState.current.active = false;
        document.body.style.cursor = "auto";
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Inner juice core mapped with exact juice texture from uploaded turnaround sheet */}
      <mesh geometry={liquidGeo}>
        <meshStandardMaterial
          map={juiceBodyTex}
          roughness={0.32}
          metalness={0.02}
        />
      </mesh>

      {/* Outer transparent PET shell with fine condensation droplets */}
      <mesh geometry={outerGeo}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.18}
          roughness={0.08}
          metalness={0.02}
          ior={1.46}
          clearcoat={1}
          clearcoatRoughness={0.06}
          reflectivity={0.85}
          bumpMap={condensationMap}
          bumpScale={0.016}
          depthWrite={false}
        />
      </mesh>

      {/* Exact Front Label (0°) */}
      <mesh geometry={frontLabelGeo} position={[0, -0.52, 0]}>
        <meshStandardMaterial
          map={frontLabelTex}
          transparent
          alphaTest={0.08}
          roughness={0.38}
          metalness={0.08}
        />
      </mesh>

      {/* Exact Back Label (180°) with Nutrition Facts, Ingredients, Barcode */}
      <mesh geometry={backLabelGeo} position={[0, -0.52, 0]}>
        <meshStandardMaterial
          map={backLabelTex}
          transparent
          alphaTest={0.08}
          roughness={0.38}
          metalness={0.08}
        />
      </mesh>

      {/* Black ribbed screw cap + exact Top View disc */}
      <group>
        {/* Main cap cylinder */}
        <mesh position={[0, 2.52, 0]}>
          <cylinderGeometry args={[0.58, 0.585, 0.5, isMobile ? 36 : 64]} />
          <meshPhysicalMaterial
            color="#111111"
            roughness={0.28}
            metalness={0.16}
            clearcoat={0.5}
          />
        </mesh>

        {/* Beveled top rim */}
        <mesh position={[0, 2.785, 0]}>
          <cylinderGeometry args={[0.54, 0.58, 0.035, isMobile ? 36 : 64]} />
          <meshPhysicalMaterial
            color="#161616"
            roughness={0.25}
            metalness={0.18}
            clearcoat={0.55}
          />
        </mesh>

        {/* Exact Top View Cap Disc from uploaded sheet */}
        <mesh position={[0, 2.804, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.538, isMobile ? 36 : 64]} />
          <meshStandardMaterial
            map={capTopTex}
            roughness={0.55}
            metalness={0.05}
          />
        </mesh>

        {/* Tamper-evident lower collar ring */}
        <mesh position={[0, 2.24, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.075, isMobile ? 36 : 64]} />
          <meshPhysicalMaterial
            color="#0D0D0D"
            roughness={0.32}
            metalness={0.14}
          />
        </mesh>

        {/* 48 vertical grip ribs */}
        <instancedMesh ref={ribsRef} args={[undefined, undefined, ribCount]}>
          <boxGeometry args={[0.02, 0.39, 0.02]} />
          <meshStandardMaterial
            color="#1D1D1D"
            roughness={0.34}
            metalness={0.18}
          />
        </instancedMesh>
      </group>
    </group>
  );
}
