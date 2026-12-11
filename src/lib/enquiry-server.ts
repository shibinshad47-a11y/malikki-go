import { NextRequest, NextResponse } from "next/server";

interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const rateMap = new Map<string, RateEntry>();

export function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) {
    return fwd.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") ?? "unknown";
}

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateMap.size > 500) {
    for (const [key, entry] of rateMap.entries()) {
      if (entry.resetAt <= now) {
        rateMap.delete(key);
      }
    }
  }
  const existing = rateMap.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  existing.count += 1;
  return false;
}

export function hasHoneypotValue(body: unknown): boolean {
  return (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website.trim().length > 0
  );
}

export async function forwardEnquiryPayload(
  payload: Record<string, unknown>,
  subject: string
): Promise<NextResponse> {
  const endpoint = process.env.ENQUIRY_ENDPOINT?.trim();

  if (endpoint) {
    try {
      const upstream = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            ok: false,
            mode: "upstream_error",
            message:
              "We could not deliver your enquiry right now. Please try again shortly or reach out via our official channels.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          mode: "live",
          message:
            "Thank you. Your enquiry for MALIKKI MANGO JUICE has been received.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          mode: "upstream_error",
          message:
            "Connection to the enquiry service failed. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendTo = process.env.ENQUIRY_TO_EMAIL?.trim();
  const resendFrom =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || "enquiries@malikkijuice.com";

  if (resendKey && resendTo) {
    try {
      const lines = Object.entries(payload)
        .map(([k, v]) => `${k}: ${String(v ?? "")}`)
        .join("\n");

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          subject,
          text: lines,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            mode: "upstream_error",
            message:
              "We could not deliver your enquiry email right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          mode: "live",
          message:
            "Thank you. Your enquiry for MALIKKI MANGO JUICE has been received.",
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          mode: "upstream_error",
          message:
            "Connection to the email service failed. Please try again shortly.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      mode: "unconfigured",
      message:
        "No enquiry backend service is configured yet. Set ENQUIRY_ENDPOINT (or RESEND_API_KEY and ENQUIRY_TO_EMAIL) in your environment to receive live submissions.",
    },
    { status: 503 }
  );
}
