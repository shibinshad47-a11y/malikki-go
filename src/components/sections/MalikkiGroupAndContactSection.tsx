"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { BRAND, CONTACT, NAV_LINKS, getWhatsAppUrl } from "@/config/site";
import { ContactFormValues, contactSchema } from "@/lib/enquiry-schema";

interface MalikkiGroupAndContactProps {
  onOpenEnquiry: (trigger: HTMLElement | null) => void;
}

interface ContactResponseState {
  kind: "live" | "unconfigured" | "error";
  message: string;
}

export function MalikkiGroupAndContactSection({
  onOpenEnquiry,
}: MalikkiGroupAndContactProps) {
  const [groupExpanded, setGroupExpanded] = useState(false);
  const [contactState, setContactState] = useState<ContactResponseState | null>(
    null
  );
  const [lastContactText, setLastContactText] = useState("");
  const [waHintVisible, setWaHintVisible] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
      website: "",
    },
  });

  const whatsappHref = getWhatsAppUrl();
  const whatsappCustomHref = getWhatsAppUrl(
    lastContactText || BRAND.whatsappPrefill
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onSubmitContact = async (values: ContactFormValues) => {
    setContactState(null);
    setLastContactText(
      `Hello MALIKKI JUICE, my name is ${values.name} (${values.phone}, ${values.email}).\n${values.message}`
    );
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        message?: string;
      };

      if (res.ok && data.ok) {
        setContactState({
          kind: "live",
          message:
            data.message ??
            "Thank you! Your message has been received by MALIKKI JUICE.",
        });
        reset();
        return;
      }

      if (res.status === 503 || data.mode === "unconfigured") {
        setContactState({
          kind: "unconfigured",
          message:
            data.message ?? "No enquiry backend service is configured yet.",
        });
        return;
      }

      setContactState({
        kind: "error",
        message:
          data.message ??
          "Could not send your message right now. Please check your details and try again.",
      });
    } catch {
      setContactState({
        kind: "error",
        message: "Network error while sending your message. Please try again.",
      });
    }
  };

  return (
    <>
      {/* MALIKKI GROUP SECTION */}
      <section
        id="malikki-group"
        data-header-theme="dark"
        className="gold-sweep relative overflow-hidden border-y border-gold/25 bg-[#080808] py-20 text-white lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 25% 50%, rgba(214,170,66,0.22), rgba(8,8,8,0) 60%)",
          }}
        />

        <div className="site-container relative z-10">
          <div className="mx-auto max-w-4xl rounded-3xl border border-gold/45 bg-gradient-to-b from-white/[0.04] to-transparent p-8 text-center backdrop-blur-sm sm:p-12">
            <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white p-2.5 ring-2 ring-gold/80 shadow-[0_0_35px_rgba(214,170,66,0.3)]">
              <Image
                src="/brand/malikki-group-logo.png"
                alt="MALIKKI GROUP Logo"
                width={96}
                height={96}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-gold/55" />
              <span className="text-xs font-semibold uppercase tracking-[0.32em] text-gold-light">
                {BRAND.groupName}
              </span>
              <span className="h-px w-12 bg-gold/55" />
            </div>

            <h2 className="fluid-section-title mt-3 font-serif font-semibold text-white">
              THE WORLD OF{" "}
              <span className="text-mango">MALIKKI</span>
            </h2>

            <p className="fluid-body mx-auto mt-4 max-w-2xl text-white/80">
              Discover the identity and vision behind the MALIKKI brand.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setGroupExpanded((prev) => !prev)}
                aria-expanded={groupExpanded}
                className="inline-flex items-center gap-2 rounded-full border border-gold bg-gold/15 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-light transition-all hover:bg-mango hover:border-mango hover:text-[#080808]"
              >
                <span>EXPLORE MALIKKI GROUP</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform ${
                    groupExpanded ? "rotate-90" : ""
                  }`}
                />
              </button>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-mango hover:text-mango"
              >
                <Instagram className="h-4 w-4" />
                <span>{BRAND.instagramHandle}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {groupExpanded && (
              <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-gold/35 bg-[#080808]/90 p-6 text-left text-sm leading-relaxed text-white/85">
                <p>
                  {BRAND.groupName} presents{" "}
                  <strong className="text-mango">
                    {BRAND.productName} ({BRAND.volume})
                  </strong>
                  — uniting clean, modern presentation with refreshing mango
                  character and the brand spirit &ldquo;{BRAND.tagline}&rdquo;.
                  Follow official announcements at{" "}
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-mango underline underline-offset-4"
                  >
                    {BRAND.instagramHandle}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        data-header-theme="light"
        className="bg-cream py-20 text-[#080808] lg:py-28"
      >
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info & Configurable Contact Channels */}
            <div className="min-w-0 space-y-6 lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-dark">
                  CONTACT
                </span>
                <span className="h-px w-10 bg-gold" />
              </div>

              <h2 className="fluid-section-title font-serif font-semibold text-[#080808]">
                LET&apos;S <span className="text-gold-dark">CONNECT</span>
              </h2>

              <p className="fluid-body text-[#080808]/75">
                Have a question, want to place an order, or planning an event?
                Get in touch with us.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-mango hover:text-[#080808]"
                  >
                    <MessageCircle className="h-4 w-4 text-mango" />
                    <span>WhatsApp Us</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setWaHintVisible((prev) => !prev)}
                    aria-expanded={waHintVisible}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-white px-6 py-3.5 text-sm font-semibold text-[#080808] transition-colors hover:border-mango hover:bg-mango"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-dark" />
                    <span>WhatsApp Contact</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={(e) => onOpenEnquiry(e.currentTarget)}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#080808] px-6 py-3.5 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#080808] hover:text-white"
                >
                  <span>Plan Your Event</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {waHintVisible && !whatsappHref && (
                <p className="rounded-xl border border-gold/45 bg-white p-3.5 text-xs text-[#080808]/80">
                  WhatsApp business number is configurable via{" "}
                  <code className="font-semibold">
                    NEXT_PUBLIC_WHATSAPP_NUMBER
                  </code>
                  . Please use the enquiry form alongside or connect on{" "}
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    {BRAND.instagramHandle}
                  </a>
                  .
                </p>
              )}

              {/* Configurable Contact Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-gold/35 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2.5 text-gold-dark">
                    <Phone className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Phone
                    </span>
                  </div>
                  {CONTACT.phone ? (
                    <a
                      href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
                      className="mt-2.5 block text-sm font-semibold text-[#080808] hover:text-gold-dark"
                    >
                      {CONTACT.phone}
                    </a>
                  ) : (
                    <p className="mt-2.5 text-xs font-medium text-[#080808]/55">
                      Configurable via environment
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-gold/35 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2.5 text-gold-dark">
                    <Mail className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Email
                    </span>
                  </div>
                  {CONTACT.email ? (
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="mt-2.5 block text-sm font-semibold text-[#080808] hover:text-gold-dark"
                    >
                      {CONTACT.email}
                    </a>
                  ) : (
                    <p className="mt-2.5 text-xs font-medium text-[#080808]/55">
                      Configurable via environment
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-gold/35 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2.5 text-gold-dark">
                    <MapPin className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Address
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-medium text-[#080808]/70">
                    {CONTACT.address || "Configurable via environment"}
                  </p>
                </div>

                <div className="rounded-2xl border border-gold/35 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2.5 text-gold-dark">
                    <Instagram className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Social
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#080808] underline decoration-gold underline-offset-4 hover:text-gold-dark"
                    >
                      <span>{BRAND.instagramHandle}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Functional Contact Enquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-3xl border border-gold/45 bg-white p-6 shadow-lg sm:p-8">
                <h3 className="font-serif text-2xl font-semibold text-[#080808]">
                  Send an Enquiry
                </h3>
                <p className="mt-1 text-sm text-[#080808]/70">
                  Leave your details below and our team will connect with you.
                </p>

                {contactState && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-5 rounded-2xl border p-4 text-sm ${
                      contactState.kind === "live"
                        ? "border-mango bg-mango/15 text-[#080808]"
                        : "border-gold bg-[#080808] text-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {contactState.kind === "live" ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-mango" />
                      )}
                      <div className="space-y-2">
                        <p className="font-semibold">
                          {contactState.kind === "live"
                            ? "Message Sent"
                            : contactState.kind === "unconfigured"
                              ? "Enquiry Backend Not Configured"
                              : "Submission Issue"}
                        </p>
                        <p className="opacity-85">{contactState.message}</p>
                        {contactState.kind === "unconfigured" &&
                          whatsappCustomHref && (
                            <a
                              href={whatsappCustomHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-mango px-3.5 py-1.5 text-xs font-bold text-[#080808]"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Send via WhatsApp</span>
                            </a>
                          )}
                      </div>
                    </div>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit(onSubmitContact)}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("website")}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#080808]/80"
                      >
                        Contact Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        {...register("name")}
                        className="w-full rounded-xl border border-gold/40 bg-cream/60 px-4 py-3 text-sm text-[#080808] placeholder:text-[#080808]/40 focus:border-[#080808] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-gold-dark" role="alert">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#080808]/80"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Your phone number"
                        aria-invalid={Boolean(errors.phone)}
                        {...register("phone")}
                        className="w-full rounded-xl border border-gold/40 bg-cream/60 px-4 py-3 text-sm text-[#080808] placeholder:text-[#080808]/40 focus:border-[#080808] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-gold-dark" role="alert">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#080808]/80"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      {...register("email")}
                      className="w-full rounded-xl border border-gold/40 bg-cream/60 px-4 py-3 text-sm text-[#080808] placeholder:text-[#080808]/40 focus:border-[#080808] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-gold-dark" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#080808]/80"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      maxLength={1000}
                      placeholder="Tell us about your order enquiry or event..."
                      aria-invalid={Boolean(errors.message)}
                      {...register("message")}
                      className="w-full resize-none rounded-xl border border-gold/40 bg-cream/60 px-4 py-3 text-sm text-[#080808] placeholder:text-[#080808]/40 focus:border-[#080808] focus:bg-white focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-gold-dark" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#080808] px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-mango hover:text-[#080808] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {isSubmitting && (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      )}
                      <span>
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLACK & YELLOW LUXURY FOOTER */}
      <footer className="border-t border-gold/30 bg-[#080808] py-12 text-white">
        <div className="site-container">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-gold/25 pb-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 ring-1 ring-gold/75">
                <Image
                  src="/brand/malikki-group-logo.png"
                  alt="MALIKKI JUICE Logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-base font-semibold tracking-[0.18em] text-mango">
                  {BRAND.brandName}
                </p>
                <p className="text-xs font-medium tracking-wider text-white/75">
                  &ldquo;{BRAND.tagline}&rdquo; · {BRAND.productName} (
                  {BRAND.volume})
                </p>
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-5 text-sm text-white/80"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="transition-colors hover:text-mango"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MALIKKI JUICE on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 text-white transition-colors hover:border-mango hover:text-mango"
              >
                <Instagram className="h-4 w-4" />
              </a>

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MALIKKI JUICE on WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 text-white transition-colors hover:border-mango hover:text-mango"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              )}

              {CONTACT.youtubeUrl && (
                <a
                  href={CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MALIKKI JUICE on YouTube"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 text-white transition-colors hover:border-mango hover:text-mango"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              )}

              <button
                type="button"
                onClick={(e) => onOpenEnquiry(e.currentTarget)}
                className="inline-flex items-center gap-1.5 rounded-full bg-mango px-5 py-2.5 text-xs font-bold text-[#080808] transition-colors hover:bg-gold-light"
              >
                <span>Plan Your Event</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-white/65 sm:flex-row">
            <p>© 2026 MALIKKI JUICE. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              {CONTACT.phone && <span>{CONTACT.phone}</span>}
              {CONTACT.email && <span>{CONTACT.email}</span>}
              {CONTACT.address && <span>{CONTACT.address}</span>}
            </div>
            <p className="font-serif text-sm font-semibold tracking-[0.22em] text-mango">
              SPIRIT IN EACH SIP.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
