import { NextResponse } from "next/server";
import { formatLeadMessage, parseLead } from "@/lib/leads";

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

// Best-effort limit: each server instance keeps its own counts.
const hits = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, hit] of hits) {
    if (hit.resetAt < now) hits.delete(key);
  }
  const hit = hits.get(ip);
  if (!hit) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  hit.count += 1;
  return hit.count > MAX_PER_WINDOW;
}

function fail(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

/** Sends a contact form lead to Telegram. Reports success only once Telegram accepts it. */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) return fail("Too many attempts. Please try again in a minute.", 429);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("Please fill in the form.", 400);
  }

  const parsed = parseLead(body);
  if ("error" in parsed) return fail(parsed.error, 400);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[leads] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return fail("We could not send your enquiry.", 503);
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatLeadMessage(parsed.lead),
        reply_markup: {
          inline_keyboard: [
            [{ text: "Reply on WhatsApp", url: `https://wa.me/${parsed.lead.whatsapp}` }],
          ],
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("[leads] Telegram rejected the message:", response.status);
      return fail("We could not send your enquiry.", 502);
    }
  } catch (error) {
    // Log the name only: a fetch error can include the URL, which contains the token.
    console.error("[leads] Telegram request failed:", error instanceof Error ? error.name : "unknown");
    return fail("We could not send your enquiry.", 502);
  }

  return NextResponse.json({ success: true });
}
