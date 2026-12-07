import "server-only";
import { promises as fs } from "fs";
import path from "path";

/**
 * MODULAR LEAD DELIVERY
 * ---------------------------------------------------------------------------
 * Each submission is passed to every configured adapter. Configure adapters
 * with environment variables (see .env.example):
 *   - SMTP (Nodemailer)  → SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, LEADS_TO_EMAIL
 *   - Webhook (any CRM)  → LEADS_WEBHOOK_URL (+ optional LEADS_WEBHOOK_SECRET)
 *   - Local file (dev)   → automatic in development when nothing else is set
 *
 * In production with no adapter configured, delivery throws NotConfiguredError
 * and the API responds 503 so the form never pretends a message was sent.
 * To add another provider, write a function matching `Adapter` and add it to `adapters()`.
 */

export type Lead = { kind: string; label: string; data: Record<string, unknown>; meta: { ip: string; userAgent: string; page: string; submittedAt: string } };
type Adapter = { name: string; send: (lead: Lead) => Promise<void> };

export class NotConfiguredError extends Error {}

const escape = (v: unknown) =>
  String(Array.isArray(v) ? v.join(", ") : v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

const humanKey = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

function smtpAdapter(): Adapter | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, LEADS_TO_EMAIL, LEADS_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !LEADS_TO_EMAIL) return null;
  return {
    name: "smtp",
    async send(lead) {
      const nodemailer = (await import("nodemailer")).default;
      const transport = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT || 587),
        secure: SMTP_SECURE === "true",
        auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      });
      const rows = Object.entries(lead.data)
        .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#555;vertical-align:top"><b>${escape(humanKey(k))}</b></td><td style="padding:6px 12px">${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("");
      const replyTo = typeof lead.data.email === "string" ? lead.data.email : undefined;
      await transport.sendMail({
        from: LEADS_FROM_EMAIL || SMTP_USER,
        to: LEADS_TO_EMAIL,
        replyTo,
        subject: `[Adwordix] ${lead.label}`,
        text: Object.entries(lead.data).map(([k, v]) => `${humanKey(k)}: ${Array.isArray(v) ? v.join(", ") : v}`).join("\n") + `\n\nPage: ${lead.meta.page}\nTime: ${lead.meta.submittedAt}`,
        html: `<h2 style="font-family:sans-serif">${escape(lead.label)}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table><p style="font-family:sans-serif;font-size:12px;color:#888">Page: ${escape(lead.meta.page)}<br>Time: ${escape(lead.meta.submittedAt)}</p>`,
      });
    },
  };
}

function webhookAdapter(): Adapter | null {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (!url) return null;
  return {
    name: "webhook",
    async send(lead) {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(process.env.LEADS_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEADS_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    },
  };
}

function devFileAdapter(): Adapter {
  return {
    name: "dev-file",
    async send(lead) {
      const dir = path.join(process.cwd(), ".data");
      await fs.mkdir(dir, { recursive: true });
      await fs.appendFile(path.join(dir, "leads.jsonl"), JSON.stringify(lead) + "\n", "utf8");
      console.info(`[leads] ${lead.label} saved to .data/leads.jsonl (development only — configure SMTP or a webhook for production)`);
    },
  };
}

function adapters(): Adapter[] {
  const list = [smtpAdapter(), webhookAdapter()].filter(Boolean) as Adapter[];
  if (list.length === 0 && process.env.NODE_ENV !== "production") list.push(devFileAdapter());
  return list;
}

export function isDeliveryConfigured() {
  return adapters().length > 0;
}

export async function deliverLead(lead: Lead) {
  const list = adapters();
  if (list.length === 0) throw new NotConfiguredError("No lead delivery adapter configured");
  const results = await Promise.allSettled(list.map((a) => a.send(lead)));
  const ok = results.filter((r) => r.status === "fulfilled").length;
  results.forEach((r, i) => { if (r.status === "rejected") console.error(`[leads] adapter "${list[i].name}" failed:`, r.reason); });
  if (ok === 0) throw new Error("All lead delivery adapters failed");
}
