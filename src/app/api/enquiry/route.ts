import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";

// Simple in-memory sliding window rate limiter
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;
const ipRequestCounts = new Map<string, { count: number; resetTime: number }>();

export async function POST(request: NextRequest) {
  try {
    // 1. IP Rate Limiting Check
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous-client";

    const now = Date.now();
    const rateLimitData = ipRequestCounts.get(ip);

    if (rateLimitData && now < rateLimitData.resetTime) {
      if (rateLimitData.count >= MAX_REQUESTS_PER_WINDOW) {
        return NextResponse.json(
          {
            success: false,
            error: "Too many enquiries submitted from this network. Please wait a moment before trying again.",
          },
          { status: 429 }
        );
      }
      rateLimitData.count += 1;
    } else {
      ipRequestCounts.set(ip, {
        count: 1,
        resetTime: now + RATE_LIMIT_WINDOW_MS,
      });
    }

    // 2. Parse request body
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload in request." },
        { status: 400 }
      );
    }

    // 3. Honeypot Spam Defense Check (Rule 14 & Section 17)
    // If the hidden bot field is populated, silently reject or abort
    if (body.botField && String(body.botField).trim().length > 0) {
      // Intentional delay to thwart automated spam scrapers
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return NextResponse.json(
        { success: false, error: "Automated submission detected." },
        { status: 400 }
      );
    }

    // 4. Server-Side Schema Validation via Zod
    const validationResult = enquirySchema.safeParse(body);
    if (!validationResult.success) {
      const formattedErrors = validationResult.error.format();
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed. Please review the highlighted fields.",
          details: formattedErrors,
        },
        { status: 400 }
      );
    }

    const validData = validationResult.data;

    // 5. In production, connect to Supabase PostgreSQL or Resend here if configured
    // For now, log sanitized payload securely on server
    console.log("[Enquiry Received - Server Handler]:", {
      timestamp: new Date().toISOString(),
      fullName: validData.fullName,
      email: validData.email,
      phone: validData.phone || "N/A",
      organization: validData.organization || "N/A",
      enquiryType: validData.enquiryType,
      messageLength: validData.message.length,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you for contacting Vidhwan Labs. Your enquiry has been received and our advisory team will respond within 1-2 business days.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Enquiry Handler Internal Error]:", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
