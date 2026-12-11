"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/config/site";

interface NavbarProps {
  onOpenEnquiry: (trigger: HTMLElement | null) => void;
}

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  // Track scrolled state + which surface theme sits directly behind the sticky header
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      if (y <= 36) {
        setIsLightSurface(false);
        return;
      }

      const themedSections =
        document.querySelectorAll<HTMLElement>("[data-header-theme]");
      let light = false;
      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 52 && rect.bottom > 52) {
          light = sec.dataset.headerTheme === "light";
          break;
        }
      }
      setIsLightSurface(light);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active link via IntersectionObserver
  useEffect(() => {
    const sectionEls = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionEls.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Accessible mobile drawer focus trap & ESC handling
  useEffect(() => {
    if (!drawerOpen) return;
    const container = drawerRef.current;
    const focusables = container?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const isLightTheme = scrolled && isLightSurface;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setDrawerOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          !scrolled
            ? "bg-transparent py-4"
            : isLightTheme
              ? "border-b border-gold/25 bg-cream/92 py-3 text-luxury-black shadow-sm backdrop-blur-xl"
              : "border-b border-gold/20 bg-luxury-black/88 py-3 text-cream shadow-lg backdrop-blur-xl"
        }`}
      >
        <div className="site-container flex items-center justify-between gap-4">
          {/* Left: Brand Logo (cream circular badge on dark, untouched on light) */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
            className="group flex items-center gap-3 rounded-full focus-visible:outline-none"
            aria-label={`${BRAND.brandName} — ${BRAND.groupName} Home`}
          >
            <span
              className={`relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full transition-transform duration-300 group-hover:scale-105 ${
                isLightTheme
                  ? "bg-white ring-1 ring-gold/50"
                  : "bg-cream ring-2 ring-gold/80 shadow-[0_0_20px_rgba(214,170,66,0.3)]"
              }`}
            >
              <Image
                src="/brand/malikki-group-logo.png"
                alt="MALIKKI JUICE Logo"
                width={48}
                height={48}
                className="h-10 w-10 object-contain"
                priority
              />
            </span>
            <span
              className={`hidden h-7 w-px sm:block ${
                isLightTheme ? "bg-gold/45" : "bg-gold/35"
              }`}
            />
            <span className="hidden flex-col sm:flex">
              <span
                className={`font-serif text-sm font-semibold tracking-[0.22em] ${
                  isLightTheme ? "text-luxury-black" : "text-gold-light"
                }`}
              >
                {BRAND.brandName}
              </span>
              <span
                className={`text-[10px] font-medium tracking-[0.2em] ${
                  isLightTheme ? "text-luxury-black/70" : "text-white/70"
                }`}
              >
                {BRAND.groupName}
              </span>
            </span>
          </a>

          {/* Centre: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`group relative py-1.5 text-sm font-medium tracking-wide transition-colors ${
                    isLightTheme
                      ? isActive
                        ? "text-luxury-black"
                        : "text-luxury-black/70 hover:text-luxury-black"
                      : isActive
                        ? "text-mango"
                        : "text-cream/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-mango via-gold to-gold-light transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Plan Your Event CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => onOpenEnquiry(e.currentTarget)}
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                isLightTheme
                  ? "bg-luxury-black text-cream hover:bg-luxury-black/90"
                  : "border border-gold/70 bg-luxury-black/90 text-cream hover:border-mango hover:bg-mango hover:text-luxury-black"
              }`}
            >
              <span>Plan Your Event</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                isLightTheme
                  ? "border-luxury-black/20 text-luxury-black hover:bg-luxury-black/5"
                  : "border-gold/35 text-cream hover:bg-white/10"
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Drawer rendered outside backdrop-filtered header */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              id="mobile-nav-drawer"
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[min(85vw,360px)] flex-col justify-between border-l border-gold/30 bg-[#101010] p-6 text-cream shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-cream p-1">
                      <Image
                        src="/brand/malikki-group-logo.png"
                        alt="Malikki Group Logo"
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span className="font-serif text-sm font-semibold tracking-[0.18em] text-gold-light">
                      {BRAND.brandName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      menuButtonRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-cream hover:border-mango hover:text-mango"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? "border border-gold/40 bg-gold/10 text-mango"
                            : "text-cream/85 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-gold/20 pt-5">
                <button
                  type="button"
                  onClick={(e) => {
                    setDrawerOpen(false);
                    onOpenEnquiry(e.currentTarget);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-mango px-5 py-3.5 text-sm font-bold text-luxury-black transition-transform hover:scale-[1.02]"
                >
                  <span>Plan Your Event</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
