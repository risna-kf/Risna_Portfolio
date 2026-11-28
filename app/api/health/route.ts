import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Lightweight health check reporting Next.js API availability and email configuration state.
 */
export async function GET() {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() || process.env.CONTACT_WEBHOOK_URL?.trim()
  );

  return NextResponse.json(
    {
      success: true,
      message: "Portfolio API is healthy.",
      data: {
        status: "ok",
        emailConfigured,
        timestamp: new Date().toISOString(),
      },
    },
    { status: 200 }
  );
}
