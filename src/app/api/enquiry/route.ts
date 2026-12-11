import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";
import {
  forwardEnquiryPayload,
  getClientIp,
  hasHoneypotValue,
  isRateLimited,
} from "@/lib/enquiry-server";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        mode: "rate_limited",
        message: "Too many enquiry requests. Please wait a minute and try again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        mode: "invalid_json",
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }

  if (hasHoneypotValue(body)) {
    return NextResponse.json(
      {
        ok: false,
        mode: "rejected",
        message: "Unable to process submission.",
      },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        mode: "validation_error",
        message: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  const payload = {
    enquiryType: "Event Enquiry",
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    eventType: parsed.data.eventType,
    eventDate: parsed.data.eventDate,
    location: parsed.data.location,
    quantity: parsed.data.quantity,
    message: parsed.data.message,
    product: "MALIKKI MANGO JUICE (250 ml)",
    submittedAt: new Date().toISOString(),
  };

  return forwardEnquiryPayload(
    payload,
    `MALIKKI JUICE Event Enquiry — ${parsed.data.eventType} (${parsed.data.quantity} bottles)`
  );
}
