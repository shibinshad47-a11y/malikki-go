"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND } from "@/config/site";

const AMBIENT_PARTICLES = [
  { top: "16%", left: "14%", size: 5, delay: 0 },
  { top: "28%", left: "82%", size: 4, delay: 0.8 },
  { top: "62%", left: "18%", size: 6, delay: 1.4 },
  { top: "45%", left: "74%", size: 4, delay: 0.4 },
  { top: "74%", left: "86%", size: 5, delay: 1.8 },
  { top: "22%", left: "52%", size: 3, delay: 1.1 },
] as const;

export function ProductShowcaseSection() {
  return (
    <section
      id="showcase"
      aria-label="Premium Product Showcase"
      data-header-theme="dark"
      className="relative overflow-hidden bg-[#080808] py-24 text-white lg:py-32"
    >
      {/* Subtle monochrome & golden studio radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 60% 45%, rgba(255,201,40,0.2) 0%, rgba(214,170,66,0.08) 38%, rgba(8,8,8,1) 74%)",
        }}
      />

      {/* Subtle floating golden light particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {AMBIENT_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0.2, y: 0 }}
            animate={{ opacity: [0.2, 0.75, 0.2], y: [-8, 8, -8] }}
            transition={{
              duration: 5 + idx,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            className="absolute rounded-full bg-mango shadow-[0_0_12px_rgba(255,201,40,0.85)]"
          />
        ))}
      </div>

      <div className="site-container relative z-10 grid items-center gap-12 lg:grid-cols-12">
        {/* Editorial Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="min-w-0 space-y-6 lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">
              PREMIUM SHOWCASE
            </span>
            <span className="h-px w-10 bg-gold/60" />
          </div>

          <h2 className="fluid-section-title font-serif font-semibold text-white">
            THE ART OF A{" "}
            <span className="text-mango">PERFECT SERVING</span>
          </h2>

          <p className="fluid-subtitle font-serif italic text-gold-light">
            Made for Moments Worth Sharing.
          </p>

          <p className="fluid-body text-white/80">
            From everyday refreshment to special occasions,{" "}
            <span className="font-semibold text-white">{BRAND.productName}</span>{" "}
            brings a refreshing touch to every moment.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-gold/30 bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Format
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-white">
                {BRAND.volume}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/30 bg-white/[0.03] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Presentation
              </p>
              <p className="mt-1 font-serif text-xl font-semibold text-mango">
                Single Serving
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Minimalist Pedestal + Bottle Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative min-w-0 lg:col-span-7"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gold/35 bg-[#080808] shadow-2xl">
            <Image
              src="/images/showcase-pedestal.webp"
              alt="Minimalist black stone pedestal with fresh ripe mangoes"
              fill
              sizes="(max-width: 1024px) 94vw, 56vw"
              className="object-cover"
            />

            {/* Bottle placed neatly atop the center-right pedestal */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative -mt-12 ml-[22%] h-[68%] w-[34%] animate-float-slow sm:-mt-16 sm:ml-[24%]">
                <Image
                  src="/images/bottle-studio.webp"
                  alt="MALIKKI MANGO JUICE 250 ml bottle on minimalist pedestal"
                  fill
                  sizes="(max-width: 768px) 32vw, 240px"
                  className="object-contain drop-shadow-[0_24px_36px_rgba(0,0,0,0.95)]"
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080808] to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
