import { NextResponse, type NextRequest } from "next/server";
import { schemas, formLabels, type FormKind } from "@/lib/validation";
import { deliverLead, NotConfiguredError } from "@/lib/leads";

export const runtime = "nodejs";

/* Simple in-memory rate limiter (per server instance). For multi-instance
   deployments, swap for a shared store (e.g. Redis) using the same interface. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();
function rateLimited(key: string) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const MIN_FILL_MS = 2500; // humans don't submit forms in under ~2.5s

export async function POST(req: NextRequest, ctx: { params: Promise<{ form: string }> }) {
  const { form } = await ctx.params;
  if (!(form in schemas)) return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 404 });
  const kind = form as FormKind;

  // Same-origin check (CSRF hardening)
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(`${kind}:${ip}`)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 20_000) return NextResponse.json({ ok: false, error: "Payload too large." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = schemas[kind].safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const { hp, t, ...data } = parsed.data as Record<string, unknown> & { hp?: string; t?: number };
  // Spam traps: honeypot filled or submitted implausibly fast → pretend success, drop silently.
  if (hp || (typeof t === "number" && Date.now() - t < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  try {
    await deliverLead({
      kind,
      label: formLabels[kind],
      data,
      meta: {
        ip,
        userAgent: req.headers.get("user-agent")?.slice(0, 300) || "",
        page: req.headers.get("referer") || "",
        submittedAt: new Date().toISOString(),
      },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof NotConfiguredError) {
      console.error("[leads] Form submitted but no delivery adapter is configured. See .env.example.");
      return NextResponse.json(
        { ok: false, error: "Our form is temporarily unavailable. Please email us directly while we fix it." },
        { status: 503 },
      );
    }
    console.error("[leads] delivery error", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your message. Please try again or email us." }, { status: 502 });
  }
}
