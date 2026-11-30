import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const { fullName, email, phone, organization, interestCategory, consent, conversationId } = body;

    if (!fullName || !email || !consent) {
      return NextResponse.json(
        { success: false, error: "Name, email, and explicit contact consent are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    // Insert into enquiries table with source = 'chatbot'
    const supabaseAdmin = getSupabaseAdmin();
    if (supabaseAdmin) {
      const { error: dbError } = await supabaseAdmin.from("enquiries").insert({
        full_name: String(fullName).trim(),
        email: String(email).trim(),
        phone: phone ? String(phone).trim() : null,
        organisation: organization ? String(organization).trim() : null,
        enquiry_type: interestCategory || "AI Solutions",
        message: `Lead captured via Vidhwan AI Chatbot Assistant (Conversation: ${conversationId || "anonymous"})`,
        status: "new",
        source: "chatbot",
      });

      if (dbError) {
        console.error("[Chatbot Lead DB Error]:", dbError);
      }

      // Update conversation consent flag if conversationId exists
      if (conversationId) {
        await supabaseAdmin
          .from("chatbot_conversations")
          .update({ consent_to_contact: true })
          .eq("id", conversationId);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Thank you! Our advisory team will reach out with the relevant details.",
    });
  } catch (err) {
    console.error("[Chatbot Lead Route Error]:", err);
    return NextResponse.json(
      { success: false, error: "Unable to record lead. Please submit via our Contact page." },
      { status: 500 }
    );
  }
}
