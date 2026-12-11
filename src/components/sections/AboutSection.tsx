"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BRAND, PACKAGING_STATEMENT_NOTE } from "@/config/site";

export function AboutSection() {
  return (
    <section
      id="about"
      data-header-theme="light"
      className="relative overflow-hidden bg-cream py-20 text-[#080808] lg:py-28"
    >
      <div className="site-container grid items-center gap-12 lg:grid-cols-12">
        {/* Editorial Brand Story */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="min-w-0 space-y-6 lg:col-span-6"
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
              ABOUT MALIKKI
            </span>
            <span className="h-px w-10 bg-gold" />
          </div>

          <h2 className="fluid-section-title font-serif font-semibold text-[#080808]">
            MORE THAN{" "}
            <span className="text-gold-dark">JUST A JUICE</span>
          </h2>

          <p className="fluid-body max-w-xl text-[#080808]/80">
            {BRAND.brandName} is a premium mango juice brand focused on
            refreshing experiences, quality presentation and convenient serving.
          </p>

          {/* Brand Philosophy Cards strictly in Black, White & Yellow */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-2xl bg-mango p-5 text-[#080808] shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider">
                Identity
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold">
                {BRAND.category}
              </p>
            </div>
            <div className="rounded-2xl border border-gold/45 bg-white p-5 text-[#080808] shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                Packaging
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold">
                100% Natural*
              </p>
            </div>
            <div className="rounded-2xl bg-[#080808] p-5 text-white shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-mango">
                Serving
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold">
                {BRAND.volume} Bottle
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gold/40 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-dark">
              Brand Philosophy
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#080808]/80">
              Designed for effortless serving and refined table presentation,{" "}
              {BRAND.productName} brings a crisp, celebratory presence to
              everyday moments and memorable gatherings alike.
            </p>
          </div>

          {/* Large Brand Statement */}
          <div className="border-l-4 border-mango pl-5 pt-1">
            <p className="font-serif text-3xl font-semibold tracking-[0.06em] text-[#080808] sm:text-4xl">
              SPIRIT IN EACH SIP.
            </p>
          </div>

          <p className="text-xs text-[#080808]/60">
            *{PACKAGING_STATEMENT_NOTE}
          </p>
        </motion.div>

        {/* Right Mango-Inspired Visual & Bottle Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="relative min-w-0 lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-gold/50 bg-[#080808] p-8 shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(circle at 60% 40%, rgba(255,201,40,0.34), rgba(214,170,66,0.12) 48%, rgba(8,8,8,0.96) 82%)",
              }}
            />

            <div className="relative z-10 flex min-h-[380px] items-center justify-center sm:min-h-[460px]">
              <div className="relative h-80 w-60 animate-float-slow sm:h-96 sm:w-72">
                <Image
                  src="/images/bottle-studio.webp"
                  alt="MALIKKI MANGO JUICE 250 ml premium bottle presentation"
                  fill
                  sizes="(max-width: 768px) 68vw, 320px"
                  className="object-contain drop-shadow-[0_24px_40px_rgba(255,201,40,0.28)]"
                />
              </div>

              <div className="pointer-events-none absolute bottom-2 left-2 h-32 w-32 sm:h-40 sm:w-40">
                <Image
                  src="/textures/mango-whole.webp"
                  alt="Fresh ripe mango"
                  fill
                  sizes="160px"
                  className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)]"
                />
              </div>

              <div className="pointer-events-none absolute bottom-3 right-3 h-28 w-32 sm:h-36 sm:w-40">
                <Image
                  src="/textures/mango-slices.webp"
                  alt="Fresh mango slices"
                  fill
                  sizes="160px"
                  className="object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
