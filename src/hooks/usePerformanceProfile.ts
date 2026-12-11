"use client";

import { useEffect, useState } from "react";

export interface PerformanceProfile {
  ready: boolean;
  webglSupported: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  lowTierGpu: boolean;
  canRender3D: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function usePerformanceProfile(): PerformanceProfile {
  const [profile, setProfile] = useState<PerformanceProfile>({
    ready: false,
    webglSupported: true,
    reducedMotion: false,
    isMobile: false,
    lowTierGpu: false,
    canRender3D: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");

    const compute = () => {
      const webglSupported = detectWebGL();
      const reducedMotion = motionQuery.matches;
      const isMobile = mobileQuery.matches || coarseQuery.matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory;
      const lowTierGpu =
        cores <= 2 || (typeof memory === "number" && memory <= 2);

      setProfile({
        ready: true,
        webglSupported,
        reducedMotion,
        isMobile,
        lowTierGpu,
        canRender3D: webglSupported && !reducedMotion && !lowTierGpu,
      });
    };

    compute();

    motionQuery.addEventListener("change", compute);
    mobileQuery.addEventListener("change", compute);
    coarseQuery.addEventListener("change", compute);

    return () => {
      motionQuery.removeEventListener("change", compute);
      mobileQuery.removeEventListener("change", compute);
      coarseQuery.removeEventListener("change", compute);
    };
  }, []);

  return profile;
}
