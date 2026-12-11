"use client";

import React, { useState } from "react";
import Image from "next/image";

interface PosterFallbackProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  enableTilt?: boolean;
  sizes?: string;
}

export function PosterFallback({
  src,
  alt,
  priority = false,
  className = "",
  enableTilt = true,
  sizes = "(max-width: 768px) 80vw, 42vw",
}: PosterFallbackProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: -ny * 8,
      ry: nx * 10,
    });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className={`relative flex items-center justify-center ${className}`}
      style={{ perspective: "1000px" }}
    >
      <div
        className="relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: enableTilt
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : undefined,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain drop-shadow-[0_28px_48px_rgba(255,160,0,0.28)]"
        />
      </div>
    </div>
  );
}
