export const PACKAGING_STATEMENT_NOTE =
  "100% Natural and No Preservatives are packaging statements.";

export const BRAND = {
  brandName: "MALIKKI JUICE",
  productName: "MALIKKI MANGO JUICE",
  category: "Mango Juice",
  flavor: "Mango",
  volume: "250 ml",
  packaging: "Premium individual serving bottle",
  statements: ["100% Natural", "No Preservatives"] as const,
  tagline: "Spirit in Each Sip",
  groupName: "MALIKKI GROUP",
  instagramUrl: "https://www.instagram.com/malikki_group",
  instagramHandle: "@malikki_group",
  whatsappPrefill:
    "Hello MALIKKI JUICE, I would like to know more about your mango juice and ordering options.",
} as const;

export const CONTACT = {
  phone: (process.env.NEXT_PUBLIC_PHONE ?? "").trim(),
  email: (process.env.NEXT_PUBLIC_EMAIL ?? "").trim(),
  address: (process.env.NEXT_PUBLIC_ADDRESS ?? "").trim(),
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").trim(),
  youtubeUrl: (process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "").trim(),
} as const;

export function getWhatsAppUrl(customMessage?: string): string | null {
  const digits = CONTACT.whatsappNumber.replace(/[^\d]/g, "");
  if (!digits) return null;
  const text = encodeURIComponent(customMessage ?? BRAND.whatsappPrefill);
  return `https://wa.me/${digits}?text=${text}`;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "our-juice", label: "Our Juice", href: "#our-juice" },
  { id: "about", label: "About", href: "#about" },
  { id: "events", label: "Events", href: "#events" },
  { id: "malikki-group", label: "Malikki Group", href: "#malikki-group" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");
