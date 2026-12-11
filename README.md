# MALIKKI JUICE — MALIKKI MANGO JUICE (250 ml)

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, **Lucide Icons**, and **React Hook Form + Zod**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

| Variable | Scope | Purpose |
| --- | --- | --- |
| `ENQUIRY_ENDPOINT` | Server | Webhook URL (Formspree, Google Sheets webhook, CRM, etc.) for `/api/enquiry` and `/api/contact`. |
| `RESEND_API_KEY` | Server | Optional Resend API key (used with `ENQUIRY_TO_EMAIL`) as an email delivery alternative to `ENQUIRY_ENDPOINT`. |
| `ENQUIRY_TO_EMAIL` | Server | Destination email address when using `RESEND_API_KEY`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Client | WhatsApp business number (international digits or `+`). |
| `NEXT_PUBLIC_PHONE` | Client | Public phone number displayed in Contact & Footer. |
| `NEXT_PUBLIC_EMAIL` | Client | Public email displayed in Contact & Footer. |
| `NEXT_PUBLIC_ADDRESS` | Client | Public address displayed in Contact & Footer. |
| `NEXT_PUBLIC_YOUTUBE_URL` | Client | Optional YouTube URL. |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical domain for metadata, `sitemap.xml`, and `robots.txt`. |
