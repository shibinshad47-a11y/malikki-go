import type { Metadata } from "next";
import "./globals.css";
import { BRAND, SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BRAND.brandName} | ${BRAND.productName} (${BRAND.volume})`,
  description:
    "Discover the refreshing taste of MALIKKI MANGO JUICE, thoughtfully presented in a convenient 250 ml bottle. Spirit in Each Sip.",
  keywords: [
    "MALIKKI JUICE",
    "MALIKKI MANGO JUICE",
    "MALIKKI GROUP",
    "Mango Juice",
    "250 ml Mango Juice",
    "Event Beverage Supply",
    "Spirit in Each Sip",
  ],
  openGraph: {
    title: `${BRAND.brandName} | ${BRAND.productName} (${BRAND.volume})`,
    description:
      "Discover the refreshing taste of MALIKKI MANGO JUICE, thoughtfully presented in a convenient 250 ml bottle.",
    url: SITE_URL,
    siteName: BRAND.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/bottle-poster.webp",
        width: 700,
        height: 1500,
        alt: "MALIKKI MANGO JUICE 250 ml bottle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.brandName} | ${BRAND.productName} (${BRAND.volume})`,
    description:
      "Discover the refreshing taste of MALIKKI MANGO JUICE, thoughtfully presented in a convenient 250 ml bottle. Spirit in Each Sip.",
    images: ["/images/bottle-poster.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.groupName,
    brand: {
      "@type": "Brand",
      name: BRAND.brandName,
    },
    url: SITE_URL,
    sameAs: [BRAND.instagramUrl],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-luxury-black text-white antialiased selection:bg-mango selection:text-luxury-black">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
