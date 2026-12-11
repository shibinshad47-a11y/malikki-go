"use client";

import React from "react";
import { motion } from "framer-motion";

const PRODUCT_HIGHLIGHTS = [
  "Freshness",
  "Mango Flavor",
  "Quality",
  "Premium Presentation",
  "250 ml Convenient Bottle",
  "Event-Ready Supply",
] as const;

export function FeatureStripSection() {
  return (
    <section
      aria-label="Product highlights"
      data-header-theme="light"
      className="bg-white py-10 text-[#080808]"
    >
      <div className="site-container">
        <div className="border-y border-gold/50">
          <div className="grid grid-cols-1 divide-y divide-gold/35 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
            {PRODUCT_HIGHLIGHTS.map((highlight, index) => {
              const isSecondRowDesktop = index >= 3;
              const isOddSm = index % 2 === 1;
              return (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`flex items-center gap-3.5 px-5 py-6 ${
                    isSecondRowDesktop ? "lg:border-t lg:border-gold/35" : ""
                  } ${index >= 2 ? "sm:border-t sm:border-gold/35 lg:border-t-0" : ""} ${
                    isOddSm ? "sm:border-l sm:border-gold/35 lg:border-l-0" : ""
                  } ${index % 3 !== 0 ? "lg:border-l lg:border-gold/35" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-mango shadow-[0_0_12px_rgba(255,201,40,0.75)]"
                  />
                  <span className="text-base font-medium tracking-wide text-[#080808] sm:text-lg">
                    {highlight}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
