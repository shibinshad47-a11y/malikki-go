"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BRAND } from "@/config/site";
import { EventType } from "@/lib/enquiry-schema";

interface EventsSectionProps {
  onOpenEnquiry: (
    trigger: HTMLElement | null,
    eventType?: EventType
  ) => void;
}

interface EventCardData {
  id: string;
  title: string;
  eventType: EventType;
  image: string;
  alt: string;
}

const EVENT_CARDS: readonly EventCardData[] = [
  {
    id: "weddings",
    title: "Weddings",
    eventType: "Weddings",
    image: "/images/events/weddings.webp",
    alt: "Upscale wedding reception table illuminated by golden candlelight",
  },
  {
    id: "birthdays",
    title: "Birthday Celebrations",
    eventType: "Birthday Celebrations",
    image: "/images/events/birthdays.webp",
    alt: "Stylish birthday celebration table with warm golden candle lighting",
  },
  {
    id: "corporate",
    title: "Corporate Events",
    eventType: "Corporate Events",
    image: "/images/events/corporate.webp",
    alt: "Modern executive corporate gala reception in black and gold lighting",
  },
  {
    id: "family",
    title: "Family Gatherings",
    eventType: "Family Gatherings",
    image: "/images/events/family.webp",
    alt: "Warm upscale family dining gathering with golden ambient lighting",
  },
  {
    id: "campus",
    title: "School and College Events",
    eventType: "School and College Events",
    image: "/images/events/campus.webp",
    alt: "College and school celebration reception with warm golden stage lighting",
  },
  {
    id: "parties",
    title: "Private Parties",
    eventType: "Private Parties",
    image: "/images/events/parties.webp",
    alt: "Exclusive private evening lounge party with golden ambient lighting",
  },
] as const;

export function EventsSection({ onOpenEnquiry }: EventsSectionProps) {
  return (
    <section
      id="events"
      data-header-theme="dark"
      className="relative overflow-hidden bg-[#080808] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(circle at 80% 25%, rgba(255,201,40,0.18), rgba(8,8,8,0) 60%)",
        }}
      />

      <div className="site-container relative z-10">
        {/* Header Row */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-gold/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
                EVENTS &amp; BULK ORDERS
              </span>
              <span className="h-px w-10 bg-gold/60" />
            </div>

            <h2 className="fluid-section-title font-serif font-semibold text-white">
              MAKE EVERY EVENT{" "}
              <span className="text-mango">REFRESHING</span>
            </h2>

            <p className="fluid-body text-white/80">
              Bring {BRAND.productName} to your special occasions with convenient
              250 ml bottles and premium presentation.
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => onOpenEnquiry(e.currentTarget, "Weddings")}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-mango px-8 py-4 text-sm font-bold tracking-wider text-[#080808] shadow-[0_12px_36px_rgba(255,201,40,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            <span>PLAN YOUR EVENT</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* 6 Event Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_CARDS.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              onClick={(e) => onOpenEnquiry(e.currentTarget, card.eventType)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/35 bg-[#121212] text-left shadow-lg transition-colors duration-300 hover:border-mango"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    {BRAND.volume} Event Supply
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                    {card.title}
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-[#080808]/75 text-mango transition-all duration-300 group-hover:border-mango group-hover:bg-mango group-hover:text-[#080808]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
