"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/config/site";

export function WhatsAppFloatingButton() {
  const whatsappUrl = getWhatsAppUrl();
  const [showUnconfiguredNote, setShowUnconfiguredNote] = useState(false);

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MALIKKI JUICE on WhatsApp"
        className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2.5 rounded-full border border-gold/80 bg-[#080808] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-mango hover:bg-mango hover:text-[#080808] sm:bottom-6 sm:right-6"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mango text-[#080808]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showUnconfiguredNote && (
        <div
          role="status"
          className="w-72 rounded-2xl border border-gold/50 bg-[#080808] p-4 text-xs text-white shadow-2xl"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-semibold text-mango">WhatsApp Channel</p>
            <button
              type="button"
              onClick={() => setShowUnconfiguredNote(false)}
              aria-label="Dismiss WhatsApp notice"
              className="text-white/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 leading-relaxed text-white/80">
            WhatsApp business number can be set via{" "}
            <code className="text-mango">NEXT_PUBLIC_WHATSAPP_NUMBER</code>.
            Pre-filled enquiry text: &ldquo;{BRAND.whatsappPrefill}&rdquo;
          </p>
          <a
            href="#contact"
            onClick={() => setShowUnconfiguredNote(false)}
            className="mt-3 inline-flex rounded-full bg-mango px-3.5 py-1.5 font-bold text-[#080808]"
          >
            Go to Contact Form
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowUnconfiguredNote((prev) => !prev)}
        aria-label="WhatsApp enquiry options"
        aria-expanded={showUnconfiguredNote}
        className="inline-flex items-center gap-2.5 rounded-full border border-gold/75 bg-[#080808] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-mango hover:bg-mango hover:text-[#080808]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mango text-[#080808]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
