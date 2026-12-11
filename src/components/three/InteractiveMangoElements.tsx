"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import {
  createCondensationBumpMap,
  createMangoFleshTexture,
  createMangoSkinTexture,
} from "./proceduralTextures";

interface InteractiveTransformProps {
  homePosition: [number, number, number];
  homeRotation?: [number, number, number];
  floatSpeed?: number;
  floatAmp?: number;
  windPhase?: number;
  isLeaf?: boolean;
  children: (state: {
    hovered: boolean;
    dragging: boolean;
  }) => React.ReactNode;
}

/**
 * Shared spring-physics wrapper for touchable, hoverable, draggable 3D elements.
 * Responds to mouse, touch, and pen pointer events and smoothly springs back home.
 */
function SpringInteractive({
  homePosition,
  homeRotation = [0, 0, 0],
  floatSpeed = 1.2,
  floatAmp = 0.08,
  windPhase = 0,
  isLeaf = false,
  children,
}: InteractiveTransformProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const spring = useRef({
    offset: new THREE.Vector3(0, 0, 0),
    vel: new THREE.Vector3(0, 0, 0),
    rotOffset: new THREE.Vector3(0, 0, 0),
    rotVel: new THREE.Vector3(0, 0, 0),
    scale: 1,
    dragStart: new THREE.Vector2(0, 0),
  });

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const dt = Math.min(delta, 0.04);
    const t = state.clock.elapsedTime;
    const s = spring.current;

    // Damped spring back toward (0,0,0) when not actively dragging
    const stiffness = dragging ? 18 : 28;
    const damping = dragging ? 7 : 6.2;

    if (!dragging) {
      s.vel.x += (-stiffness * s.offset.x - damping * s.vel.x) * dt;
      s.vel.y += (-stiffness * s.offset.y - damping * s.vel.y) * dt;
      s.vel.z += (-stiffness * s.offset.z - damping * s.vel.z) * dt;
      s.offset.addScaledVector(s.vel, dt);

      s.rotVel.x += (-stiffness * s.rotOffset.x - damping * s.rotVel.x) * dt;
      s.rotVel.y += (-stiffness * s.rotOffset.y - damping * s.rotVel.y) * dt;
      s.rotVel.z += (-stiffness * s.rotOffset.z - damping * s.rotVel.z) * dt;
      s.rotOffset.addScaledVector(s.rotVel, dt);
    }

    const targetScale = dragging ? 1.14 : hovered ? 1.1 : 1.0;
    s.scale = THREE.MathUtils.lerp(s.scale, targetScale, dt * 8);

    const bobY = Math.sin(t * floatSpeed + windPhase) * floatAmp;
    const windRotZ = isLeaf
      ? Math.sin(t * 1.45 + windPhase) * 0.08 +
        Math.cos(t * 2.3 + windPhase) * 0.03
      : Math.sin(t * 0.8 + windPhase) * 0.04;
    const windRotX = isLeaf ? Math.cos(t * 1.15 + windPhase) * 0.05 : 0;

    group.position.set(
      homePosition[0] + s.offset.x,
      homePosition[1] + bobY + s.offset.y,
      homePosition[2] + s.offset.z
    );
    group.rotation.set(
      homeRotation[0] + windRotX + s.rotOffset.x,
      homeRotation[1] + s.rotOffset.y,
      homeRotation[2] + windRotZ + s.rotOffset.z
    );
    group.scale.setScalar(s.scale);
  });

  const applyTouchImpulse = (e: ThreeEvent<PointerEvent>) => {
    const s = spring.current;
    // Compute gentle push direction away from center / pointer movement
    const dirX = THREE.MathUtils.clamp(
      (e.point.x - homePosition[0]) * -1.4,
      -0.38,
      0.38
    );
    const dirY = THREE.MathUtils.clamp(
      (e.point.y - homePosition[1]) * -1.1 + 0.14,
      -0.3,
      0.38
    );
    s.vel.x += dirX * 5.2;
    s.vel.y += dirY * 5.2;
    s.vel.z += 1.6;
    s.rotVel.y += (dirX >= 0 ? 1 : -1) * 3.8;
    s.rotVel.z += (dirY >= 0 ? -1 : 1) * 2.4;
  };

  return (
    <group
      ref={groupRef}
      position={homePosition}
      rotation={homeRotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        applyTouchImpulse(e);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        if (!dragging) {
          document.body.style.cursor = "auto";
        }
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        setDragging(true);
        spring.current.dragStart.set(e.clientX, e.clientY);
        applyTouchImpulse(e);
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        e.stopPropagation();
        const dx = (e.clientX - spring.current.dragStart.x) * 0.008;
        const dy = (e.clientY - spring.current.dragStart.y) * -0.008;
        spring.current.dragStart.set(e.clientX, e.clientY);
        spring.current.offset.x = THREE.MathUtils.clamp(
          spring.current.offset.x + dx,
          -1.25,
          1.25
        );
        spring.current.offset.y = THREE.MathUtils.clamp(
          spring.current.offset.y + dy,
          -1.0,
          1.0
        );
        spring.current.rotOffset.y += dx * 1.4;
        spring.current.rotOffset.x -= dy * 1.1;
      }}
      onPointerUp={(e) => {
        if (!dragging) return;
        e.stopPropagation();
        setDragging(false);
        document.body.style.cursor = hovered ? "pointer" : "auto";
      }}
      onPointerCancel={() => {
        setDragging(false);
        document.body.style.cursor = "auto";
      }}
    >
      {children({ hovered, dragging })}
    </group>
  );
}

function buildOrganicMangoGeometry(): THREE.SphereGeometry {
  const geo = new THREE.SphereGeometry(0.6, 48, 36);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Sculpt smooth plump kidney/oval mango silhouette
    y *= 1.32;
    z *= 0.86;
    const taper = y < 0 ? 1 + y * 0.26 : 1 - y * 0.14;
    x *= taper;
    z *= taper;
    x += Math.sin(y * 1.55) * 0.08;

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildMangoSliceGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.55, 0);
  shape.quadraticCurveTo(0, -0.34, 0.55, 0);
  shape.quadraticCurveTo(0.15, 0.16, -0.55, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

function buildCurvedLeafGeometry(): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(1.15, 0.62, 12, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Gentle arch along leaf length and slight midrib cup
    const zCurve = -0.14 * x * x + 0.06 * Math.abs(y);
    pos.setZ(i, zCurve);
  }
  geo.computeVertexNormals();
  return geo;
}

export interface MangoItemConfig {
  id: string;
  type: "whole" | "hedgehog" | "slice" | "cube" | "leaf" | "droplet";
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  windPhase?: number;
}

interface InteractiveMangoFieldProps {
  items: MangoItemConfig[];
  isMobile: boolean;
}

export function InteractiveMangoField({
  items,
  isMobile,
}: InteractiveMangoFieldProps) {
  const mangoGeo = useMemo(() => buildOrganicMangoGeometry(), []);
  const sliceGeo = useMemo(() => buildMangoSliceGeometry(), []);
  const leafGeo = useMemo(() => buildCurvedLeafGeometry(), []);

  const skinTex = useMemo(() => createMangoSkinTexture(), []);
  const fleshTex = useMemo(() => createMangoFleshTexture(), []);
  const bumpTex = useMemo(() => createCondensationBumpMap(), []);

  const leafTex = useTexture("/textures/mango-leaf.webp");

  useEffect(() => {
    leafTex.colorSpace = THREE.SRGBColorSpace;
  }, [leafTex]);

  useEffect(() => {
    return () => {
      mangoGeo.dispose();
      sliceGeo.dispose();
      leafGeo.dispose();
      skinTex.dispose();
      fleshTex.dispose();
      bumpTex.dispose();
    };
  }, [mangoGeo, sliceGeo, leafGeo, skinTex, fleshTex, bumpTex]);

  // Limit object count on mobile for 60fps performance
  const visibleItems = isMobile ? items.slice(0, 9) : items;

  return (
    <group>

      {visibleItems.map((item) => {
        const s = item.scale ?? 1;
        const rot = item.rotation ?? [0, 0, 0];
        const phase = item.windPhase ?? 0;

        if (item.type === "whole") {
          return (
            <SpringInteractive
              key={item.id}
              homePosition={item.position}
              homeRotation={rot}
              floatSpeed={1.05}
              floatAmp={0.08}
              windPhase={phase}
            >
              {({ hovered, dragging }) => (
                <mesh geometry={mangoGeo} scale={s}>
                  <meshPhysicalMaterial
                    map={skinTex}
                    bumpMap={bumpTex}
                    bumpScale={0.012}
                    roughness={0.26}
                    clearcoat={0.68}
                    clearcoatRoughness={0.14}
                    emissive="#FF9800"
                    emissiveIntensity={dragging ? 0.42 : hovered ? 0.25 : 0.04}
                  />
                </mesh>
              )}
            </SpringInteractive>
          );
        }

        if (item.type === "hedgehog") {
          return (
            <SpringInteractive
              key={item.id}
              homePosition={item.position}
              homeRotation={rot}
              floatSpeed={1.15}
              floatAmp={0.07}
              windPhase={phase}
            >
              {({ hovered, dragging }) => (
                <group scale={s}>
                  {/* Curved outer skin base */}
                  <mesh rotation={[Math.PI, 0, 0]} position={[0, 0.04, 0]}>
                    <sphereGeometry args={[0.52, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.44]} />
                    <meshPhysicalMaterial
                      map={skinTex}
                      roughness={0.32}
                      clearcoat={0.5}
                      side={THREE.DoubleSide}
                      emissive="#FF8F00"
                      emissiveIntensity={dragging ? 0.35 : hovered ? 0.2 : 0.03}
                    />
                  </mesh>
                  {/* 3x3 fanned hedgehog cubes */}
                  {[-0.22, 0, 0.22].map((cx) =>
                    [-0.22, 0, 0.22].map((cz) => {
                      const dist = Math.hypot(cx, cz);
                      const tiltX = cz * 0.72;
                      const tiltZ = -cx * 0.72;
                      return (
                        <RoundedBox
                          key={`${cx}-${cz}`}
                          args={[0.19, 0.23, 0.19]}
                          radius={0.03}
                          smoothness={3}
                          position={[cx * 1.12, 0.14 - dist * 0.18, cz * 1.12]}
                          rotation={[tiltX, 0, tiltZ]}
                        >
                          <meshPhysicalMaterial
                            map={fleshTex}
                            roughness={0.2}
                            clearcoat={0.55}
                            emissive="#FFA500"
                            emissiveIntensity={dragging ? 0.45 : hovered ? 0.28 : 0.08}
                          />
                        </RoundedBox>
                      );
                    })
                  )}
                </group>
              )}
            </SpringInteractive>
          );
        }

        if (item.type === "slice") {
          return (
            <SpringInteractive
              key={item.id}
              homePosition={item.position}
              homeRotation={rot}
              floatSpeed={1.3}
              floatAmp={0.09}
              windPhase={phase}
            >
              {({ hovered, dragging }) => (
                <mesh geometry={sliceGeo} scale={s}>
                  <meshPhysicalMaterial
                    map={fleshTex}
                    roughness={0.22}
                    clearcoat={0.62}
                    emissive="#FFA000"
                    emissiveIntensity={dragging ? 0.45 : hovered ? 0.28 : 0.06}
                  />
                </mesh>
              )}
            </SpringInteractive>
          );
        }

        if (item.type === "cube") {
          return (
            <SpringInteractive
              key={item.id}
              homePosition={item.position}
              homeRotation={rot}
              floatSpeed={1.45}
              floatAmp={0.1}
              windPhase={phase}
            >
              {({ hovered, dragging }) => (
                <RoundedBox
                  args={[0.36 * s, 0.36 * s, 0.36 * s]}
                  radius={0.055 * s}
                  smoothness={4}
                >
                  <meshPhysicalMaterial
                    map={fleshTex}
                    roughness={0.18}
                    clearcoat={0.68}
                    emissive="#FFB300"
                    emissiveIntensity={dragging ? 0.48 : hovered ? 0.32 : 0.07}
                  />
                </RoundedBox>
              )}
            </SpringInteractive>
          );
        }

        if (item.type === "leaf") {
          return (
            <SpringInteractive
              key={item.id}
              homePosition={item.position}
              homeRotation={rot}
              floatSpeed={1.0}
              floatAmp={0.055}
              windPhase={phase}
              isLeaf
            >
              {({ hovered, dragging }) => (
                <mesh geometry={leafGeo} scale={s}>
                  <meshStandardMaterial
                    map={leafTex}
                    alphaTest={0.25}
                    transparent
                    side={THREE.DoubleSide}
                    roughness={0.42}
                    metalness={0.05}
                    emissive="#3A8E2A"
                    emissiveIntensity={dragging ? 0.45 : hovered ? 0.28 : 0.04}
                  />
                </mesh>
              )}
            </SpringInteractive>
          );
        }

        // Golden juice droplet
        return (
          <SpringInteractive
            key={item.id}
            homePosition={item.position}
            homeRotation={rot}
            floatSpeed={1.65}
            floatAmp={0.11}
            windPhase={phase}
          >
            {({ hovered, dragging }) => (
              <mesh scale={0.13 * s}>
                <sphereGeometry args={[1, 24, 24]} />
                <meshPhysicalMaterial
                  color="#FFBD18"
                  roughness={0.08}
                  clearcoat={1}
                  clearcoatRoughness={0.05}
                  emissive="#FFA000"
                  emissiveIntensity={dragging ? 0.65 : hovered ? 0.45 : 0.16}
                />
              </mesh>
            )}
          </SpringInteractive>
        );
      })}
    </group>
  );
}
