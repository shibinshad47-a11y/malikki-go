"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  X,
} from "lucide-react";
import {
  EVENT_TYPES,
  EnquiryFormValues,
  EventType,
  enquirySchema,
  getTodayDateISO,
} from "@/lib/enquiry-schema";
import { BRAND, CONTACT, getWhatsAppUrl } from "@/config/site";

interface EnquiryModalProps {
  open: boolean;
  defaultEventType?: EventType;
  onClose: () => void;
}

interface ApiResponseState {
  kind: "live" | "unconfigured" | "error";
  message: string;
}

export function EnquiryModal({
  open,
  defaultEventType = "Weddings",
  onClose,
}: EnquiryModalProps) {
  const titleId = useId();
  const descId = useId();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const [serverState, setServerState] = useState<ApiResponseState | null>(null);
  const [lastSubmittedSummary, setLastSubmittedSummary] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      eventType: defaultEventType,
      eventDate: "",
      location: "",
      quantity: 100,
      message: "",
      website: "",
    },
  });

  const messageValue = watch("message") ?? "";

  useEffect(() => {
    if (open) {
      setValue("eventType", defaultEventType);
      setServerState(null);
    }
  }, [open, defaultEventType, setValue]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const container = modalRef.current;
    const getFocusables = () =>
      container?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), a[href]'
      );

    const raf = requestAnimationFrame(() => {
      const list = getFocusables();
      list?.[0]?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const list = getFocusables();
        if (!list || list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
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
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerState(null);
    setLastSubmittedSummary(
      `Hello MALIKKI JUICE, I would like to enquire about an event order:\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nEvent Type: ${values.eventType}\nEvent Date: ${values.eventDate}\nLocation: ${values.location}\nQuantity: ${values.quantity} bottles\nMessage: ${values.message || "-"}`
    );

    try {
      const res = await fetch("/api/enquiry", {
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
        setServerState({
          kind: "live",
          message:
            data.message ??
            "Thank you! Your event enquiry for MALIKKI MANGO JUICE has been received.",
        });
        reset();
        return;
      }

      if (res.status === 503 || data.mode === "unconfigured") {
        setServerState({
          kind: "unconfigured",
          message:
            data.message ??
            "No enquiry backend service is configured yet.",
        });
        return;
      }

      setServerState({
        kind: "error",
        message:
          data.message ??
          "Could not submit your enquiry right now. Please check your details and try again.",
      });
    } catch {
      setServerState({
        kind: "error",
        message:
          "Network error while sending your enquiry. Please try again shortly.",
      });
    }
  };

  const whatsappFallbackHref = getWhatsAppUrl(
    lastSubmittedSummary || BRAND.whatsappPrefill
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/45 bg-[#080808] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-gold/25 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-mango">
                  {BRAND.productName} · {BRAND.volume}
                </p>
                <h2
                  id={titleId}
                  className="mt-1 font-serif text-3xl font-semibold text-white"
                >
                  Plan Your Event
                </h2>
                <p id={descId} className="mt-1 text-sm text-white/75">
                  Share your event details and required bottle quantity for{" "}
                  {BRAND.productName}.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close event enquiry modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 text-white transition-colors hover:border-mango hover:text-mango"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {serverState && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 rounded-2xl border p-4 text-sm ${
                  serverState.kind === "live"
                    ? "border-mango/60 bg-mango/15 text-white"
                    : "border-gold/55 bg-white/[0.04] text-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  {serverState.kind === "live" ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mango" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-mango" />
                  )}
                  <div className="space-y-2">
                    <p className="font-semibold text-mango">
                      {serverState.kind === "live"
                        ? "Event Enquiry Received"
                        : serverState.kind === "unconfigured"
                          ? "Enquiry Backend Not Configured"
                          : "Submission Issue"}
                    </p>
                    <p className="text-white/85">{serverState.message}</p>
                    {serverState.kind === "unconfigured" && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        {whatsappFallbackHref && (
                          <a
                            href={whatsappFallbackHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-mango px-3.5 py-1.5 text-xs font-bold text-[#080808]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send via WhatsApp</span>
                          </a>
                        )}
                        {CONTACT.email && (
                          <a
                            href={`mailto:${CONTACT.email}`}
                            className="inline-flex items-center rounded-full border border-gold/50 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-mango"
                          >
                            Email {CONTACT.email}
                          </a>
                        )}
                        <a
                          href={BRAND.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-full border border-gold/50 px-3.5 py-1.5 text-xs font-semibold text-gold-light hover:border-mango"
                        >
                          Instagram {BRAND.instagramHandle}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 space-y-4"
            >
              {/* Honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    {...register("name")}
                    className="w-full rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-mango focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Contact phone number"
                    aria-invalid={Boolean(errors.phone)}
                    {...register("phone")}
                    className="w-full rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-mango focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                    className="w-full rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-mango focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-event-type"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Event Type *
                  </label>
                  <select
                    id="enquiry-event-type"
                    aria-invalid={Boolean(errors.eventType)}
                    {...register("eventType")}
                    className="w-full rounded-xl border border-gold/30 bg-[#121212] px-4 py-2.5 text-sm text-white focus:border-mango focus:outline-none"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.eventType.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Event Date *
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    min={getTodayDateISO()}
                    aria-invalid={Boolean(errors.eventDate)}
                    {...register("eventDate")}
                    className="w-full rounded-xl border border-gold/30 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-mango focus:outline-none [color-scheme:dark]"
                  />
                  {errors.eventDate && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.eventDate.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Event Location *
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    placeholder="City or venue"
                    aria-invalid={Boolean(errors.location)}
                    {...register("location")}
                    className="w-full rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-mango focus:outline-none"
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.location.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-quantity"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Required Quantity *
                  </label>
                  <input
                    id="enquiry-quantity"
                    type="number"
                    min={1}
                    step={1}
                    placeholder="e.g. 100"
                    aria-invalid={Boolean(errors.quantity)}
                    {...register("quantity")}
                    className="w-full rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-mango focus:outline-none"
                  />
                  {errors.quantity && (
                    <p className="mt-1 text-xs text-mango" role="alert">
                      {errors.quantity.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-gold-light"
                  >
                    Additional Message
                  </label>
                  <span className="text-xs text-white/55">
                    {messageValue.length} / 500
                  </span>
                </div>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  maxLength={500}
                  placeholder="Share any serving preferences or event notes..."
                  aria-invalid={Boolean(errors.message)}
                  {...register("message")}
                  className="w-full resize-none rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-mango focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-mango" role="alert">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gold/25 pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-gold/35 px-5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-white hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-mango px-7 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#080808] transition-all hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>
                    {isSubmitting ? "Submitting..." : "SUBMIT EVENT ENQUIRY"}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
