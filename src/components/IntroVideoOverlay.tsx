"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { BRAND } from "@/config/site";

interface IntroVideoOverlayProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroVideoOverlay({
  visible,
  onComplete,
}: IntroVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setAutoplayBlocked(true);
        });
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onComplete();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, onComplete]);

  const toggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
  };

  const handleManualPlay = () => {
    const video = videoRef.current;
    if (!video) {
      onComplete();
      return;
    }
    setAutoplayBlocked(false);
    video.play().catch(() => {
      onComplete();
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="malikki-intro-video"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="MALIKKI JUICE Introduction Video"
        >
          {/* Video Canvas */}
          <video
            ref={videoRef}
            src="/videos/malikki-hero.mp4"
            autoPlay
            muted={muted}
            playsInline
            preload="auto"
            onEnded={onComplete}
            onError={onComplete}
            className="h-full w-full object-contain sm:object-cover"
          />

          {/* Subtle luxury dark vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/65 via-transparent to-[#080808]/80"
          />

          {/* Top Brand Header */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" />
              <span className="font-serif text-xs font-semibold uppercase tracking-[0.32em] text-mango sm:text-sm">
                {BRAND.brandName}
              </span>
            </div>
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.26em] text-white/70 sm:inline">
              {BRAND.tagline}
            </span>
          </div>

          {/* Fallback prompt if browser blocks autoplay */}
          {autoplayBlocked && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#080808]/85 px-6 text-center backdrop-blur-sm">
              <p className="font-serif text-2xl font-semibold tracking-wide text-mango sm:text-3xl">
                {BRAND.productName}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleManualPlay}
                  className="rounded-full bg-mango px-7 py-3 text-sm font-bold text-[#080808] transition-transform hover:scale-105"
                >
                  Play Intro Film
                </button>
                <button
                  type="button"
                  onClick={onComplete}
                  className="rounded-full border border-gold/60 px-7 py-3 text-sm font-semibold text-white transition-colors hover:border-mango hover:text-mango"
                >
                  Enter Website
                </button>
              </div>
            </div>
          )}

          {/* Bottom Controls: Mute/Unmute + Skip Intro */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-6 sm:px-10 sm:py-8">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={muted ? "Unmute intro video" : "Mute intro video"}
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-[#080808]/75 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-mango hover:text-mango"
            >
              {muted ? (
                <>
                  <VolumeX className="h-4 w-4 text-mango" />
                  <span>Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-mango" />
                  <span>Sound On</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onComplete}
              className="group inline-flex items-center gap-2 rounded-full border border-gold/60 bg-[#080808]/80 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all hover:border-mango hover:bg-mango hover:text-[#080808]"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
