"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { BRAND, PACKAGING_STATEMENT_NOTE } from "@/config/site";
import { PosterFallback } from "@/components/three/PosterFallback";

const ProductStage3D = dynamic(
  () => import("@/components/three/ProductStage3D"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="relative h-[86%] w-[78%] max-w-[360px]">
          <PosterFallback
            src="/images/bottle-poster.webp"
            alt="MALIKKI MANGO JUICE 250 ml bottle"
            className="h-full w-full"
          />
        </div>
      </div>
    ),
  }
);

const PRODUCT_CARDS = [
  {
    number: "01",
    title: "MANGO FLAVOR",
    description:
      "A refreshing mango juice experience with a distinctive mango flavor.",
  },
  {
    number: "02",
    title: "250 ML BOTTLE",
    description:
      "A convenient single-serving bottle designed for easy serving and enjoyment.",
  },
  {
    number: "03",
    title: "PREMIUM PRESENTATION",
    description:
      "An elegant bottle presentation that brings a premium touch to every occasion.",
  },
  {
    number: "04",
    title: "NO PRESERVATIVES",
    description: "Presented with the packaging statement: No Preservatives.",
  },
] as const;

export function OurJuiceSection() {
  return (
    <section
      id="our-juice"
      data-header-theme="light"
      className="relative bg-cream py-20 text-[#080808] lg:py-28"
    >
      <div className="site-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-gold/40 pb-8 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
                OUR JUICE
              </span>
              <span className="h-px w-10 bg-gold" />
            </div>
            <h2 className="fluid-section-title mt-2 font-serif font-semibold text-[#080808]">
              MEET{" "}
              <span className="text-gold-dark">MALIKKI MANGO JUICE</span>
            </h2>
          </div>
          <p className="fluid-subtitle font-serif italic text-[#080808]/80">
            Simple. Refreshing. Premium.
          </p>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT SIDE: Large 3D Bottle Presentation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="group relative flex min-h-[460px] min-w-0 flex-col items-center justify-between overflow-hidden rounded-3xl border border-gold/55 bg-[#080808] p-6 text-white shadow-2xl lg:col-span-5"
          >
            {/* Yellow & gold studio lighting accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500 group-hover:opacity-90"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(255,201,40,0.28) 0%, rgba(214,170,66,0.12) 44%, rgba(8,8,8,0.95) 80%)",
              }}
            />

            <div className="relative z-10 flex w-full items-center justify-between text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
              <span>{BRAND.productName}</span>
              <span>{BRAND.volume}</span>
            </div>

            <div className="relative z-10 h-[430px] w-full sm:h-[490px]">
              <ProductStage3D
                sectionId="product"
                enableScrollRotation
                showAngleControls
                cameraZ={8.8}
              />
            </div>

            <div className="relative z-10 mt-3 flex w-full flex-col items-center gap-2 border-t border-gold/25 pt-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-mango">
                <span>100% Natural</span>
                <span className="h-1 w-1 rounded-full bg-gold" />
                <span>No Preservatives</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Four Premium Information Cards */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="grid flex-1 gap-5 sm:grid-cols-2">
              {PRODUCT_CARDS.map((card, idx) => (
                <motion.article
                  key={card.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col justify-between rounded-2xl border border-gold/35 bg-white p-7 shadow-sm transition-all duration-300 hover:border-mango hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-4xl font-semibold tracking-tight text-gold-dark transition-colors group-hover:text-mango">
                        {card.number}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-mango opacity-75 transition-transform group-hover:scale-125" />
                    </div>
                    <div className="mt-4 h-px w-12 bg-gold/45 transition-all duration-300 group-hover:w-20 group-hover:bg-mango" />
                    <h3 className="mt-4 font-serif text-xl font-semibold tracking-wide text-[#080808]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#080808]/75">
                    {card.description}
                  </p>
                </motion.article>
              ))}
            </div>

            {/* Packaging Statement Disclaimer */}
            <p className="rounded-xl border border-gold/30 bg-white px-4 py-3 text-xs font-medium text-[#080808]/70">
              {PACKAGING_STATEMENT_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
