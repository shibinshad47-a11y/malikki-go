"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Play } from "lucide-react";
import { BRAND } from "@/config/site";
import { PosterFallback } from "@/components/three/PosterFallback";

const ProductStage3D = dynamic(
  () => import("@/components/three/ProductStage3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-[88%] w-[78%] max-w-[380px]">
          <PosterFallback
            src="/images/bottle-poster.webp"
            alt="MALIKKI MANGO JUICE 250 ml bottle"
            priority
            className="h-full w-full"
          />
        </div>
      </div>
    ),
  }
);

interface HeroSectionProps {
  onOpenEnquiry: (trigger: HTMLElement | null) => void;
  onReplayIntro: () => void;
}

export function HeroSection({ onOpenEnquiry, onReplayIntro }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      data-header-theme="dark"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] pb-20 pt-24 text-white lg:pt-24"
    >
      {/* Cinematic Deep Black & Yellow Studio Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute right-[8%] top-[10%] h-[38rem] w-[38rem] rounded-full opacity-55 blur-[130px] animate-pulse-gold"
          style={{
            background:
              "radial-gradient(circle, rgba(255,201,40,0.42) 0%, rgba(214,170,66,0.16) 46%, rgba(8,8,8,0) 78%)",
          }}
        />
        <div
          className="absolute -left-24 bottom-0 h-[26rem] w-[26rem] rounded-full opacity-25 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(214,170,66,0.3) 0%, rgba(8,8,8,0) 75%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      <div className="site-container relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 min-w-0 space-y-6 lg:order-1 lg:col-span-6"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="h-px w-8 bg-gradient-to-r from-transparent via-gold to-mango sm:w-12" />
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light sm:tracking-[0.34em]">
              {BRAND.brandName} · {BRAND.volume}
            </span>
            <span className="h-px w-8 bg-gradient-to-r from-mango via-gold to-transparent sm:w-12" />
          </div>

          <h1 className="fluid-hero-title font-serif font-semibold uppercase tracking-tight">
            <span className="block text-white">PURE MANGO.</span>
            <span className="block bg-gradient-to-r from-mango via-gold-light to-gold bg-clip-text text-transparent">
              PURE MOMENT.
            </span>
          </h1>

          <p className="fluid-body max-w-xl text-white/80">
            Discover the refreshing taste of{" "}
            <span className="font-semibold text-white">{BRAND.productName}</span>
            , thoughtfully presented in a convenient 250 ml bottle.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollTo("our-juice")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-mango px-7 py-3.5 text-sm font-bold text-[#080808] shadow-[0_12px_36px_rgba(255,201,40,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-[0_16px_44px_rgba(255,201,40,0.42)]"
            >
              <span>Explore Our Juice</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={(e) => onOpenEnquiry(e.currentTarget)}
              className="inline-flex items-center gap-2 rounded-full border border-gold/65 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-mango hover:bg-mango/15 hover:text-mango"
            >
              <span>Plan Your Event</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-white/70">
            <span className="rounded-full border border-gold/30 bg-white/[0.03] px-3.5 py-1.5 font-medium text-gold-light">
              {BRAND.packaging}
            </span>
            <span className="rounded-full border border-gold/30 bg-white/[0.03] px-3.5 py-1.5 font-medium text-white/85">
              &ldquo;{BRAND.tagline}&rdquo;
            </span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white/[0.03] px-3.5 py-1.5 font-medium text-white/80 transition-colors hover:border-mango hover:text-mango"
            >
              <Play className="h-3 w-3 text-mango" />
              <span>Replay Intro Film</span>
            </button>
          </div>
        </motion.div>

        {/* Right Interactive 360° Exact Bottle Stage + Realistic Mango Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative order-1 flex h-[470px] w-full min-w-0 flex-col items-center justify-center sm:h-[580px] lg:order-2 lg:col-span-6 lg:h-[650px]"
        >
          {/* Warm studio halo behind bottle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[74%] w-[74%] rounded-full opacity-55 blur-[75px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,201,40,0.4) 0%, rgba(214,170,66,0.14) 55%, transparent 78%)",
            }}
          />

          {/* Realistic Mango Elements framing the bottle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 left-0 z-0 h-28 w-28 opacity-85 sm:left-4 sm:h-36 sm:w-36"
          >
            <Image
              src="/textures/mango-whole.webp"
              alt=""
              fill
              sizes="144px"
              className="object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.85)]"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-14 right-0 z-0 h-24 w-28 opacity-90 sm:right-4 sm:h-32 sm:w-40"
          >
            <Image
              src="/textures/mango-slices.webp"
              alt=""
              fill
              sizes="160px"
              className="object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.9)]"
            />
          </div>

          <div className="relative z-10 h-full w-full">
            <ProductStage3D
              sectionId="hero"
              enableScrollRotation={false}
              showAngleControls
              cameraZ={8.6}
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2">
        <button
          type="button"
          onClick={() => scrollTo("our-juice")}
          aria-label="Scroll to Our Juice section"
          className="group flex h-12 w-7 items-center justify-center rounded-full border border-gold/55 bg-[#080808]/80 text-gold-light backdrop-blur-md transition-colors hover:border-mango hover:text-mango"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
