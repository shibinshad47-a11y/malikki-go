"use client";

import React, { useRef, useState } from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { IntroVideoOverlay } from "@/components/IntroVideoOverlay";
import { Navbar } from "@/components/Navbar";
import { EnquiryModal } from "@/components/EnquiryModal";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { ActiveCanvasProvider } from "@/components/three/CanvasCoordinator";
import { HeroSection } from "@/components/sections/HeroSection";
import { OurJuiceSection } from "@/components/sections/OurJuiceSection";
import { FeatureStripSection } from "@/components/sections/FeatureStripSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { MalikkiGroupAndContactSection } from "@/components/sections/MalikkiGroupAndContactSection";
import { EventType } from "@/lib/enquiry-schema";

export default function HomePage() {
  const [introVisible, setIntroVisible] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEventType, setSelectedEventType] =
    useState<EventType>("Weddings");
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenEnquiry = (
    trigger: HTMLElement | null,
    eventType: EventType = "Weddings"
  ) => {
    lastTriggerRef.current = trigger;
    setSelectedEventType(eventType);
    setModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setModalOpen(false);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <MotionProvider>
      <ActiveCanvasProvider>
        <div className="has-custom-cursor min-h-screen bg-[#080808] text-white">
          {/* First Intro Face: Opening Video */}
          <IntroVideoOverlay
            visible={introVisible}
            onComplete={() => setIntroVisible(false)}
          />

          <CustomCursor />
          <Navbar onOpenEnquiry={(trigger) => handleOpenEnquiry(trigger)} />

          <main id="main-content">
            <HeroSection
              onOpenEnquiry={(trigger) => handleOpenEnquiry(trigger)}
              onReplayIntro={() => setIntroVisible(true)}
            />
            <OurJuiceSection />
            <FeatureStripSection />
            <ProductShowcaseSection />
            <EventsSection onOpenEnquiry={handleOpenEnquiry} />
            <AboutSection />
            <MalikkiGroupAndContactSection
              onOpenEnquiry={(trigger) => handleOpenEnquiry(trigger)}
            />
          </main>

          <WhatsAppFloatingButton />

          <EnquiryModal
            open={modalOpen}
            defaultEventType={selectedEventType}
            onClose={handleCloseEnquiry}
          />
        </div>
      </ActiveCanvasProvider>
    </MotionProvider>
  );
}
