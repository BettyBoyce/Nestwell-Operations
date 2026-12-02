import { NextResponse } from "next/server";

/**
 * Receives the inquiry form and forwards it to:
 *  - email via Resend (RESEND_API_KEY + INQUIRY_TO_EMAIL), and/or
 *  - a webhook (INQUIRY_WEBHOOK_URL), e.g. a GoHighLevel inbound-webhook workflow.
 */

const FIELDS = ["name", "phone", "email", "reason", "insurer", "adjuster", "moveIn", "length", "household", "pets", "space", "message"] as const;
const LABELS: Record<(typeof FIELDS)[number], string> = {
  name: "Name",
  phone: "Phone",
  email: "Email",
  reason: "Reason",
  insurer: "Insurance company",
  adjuster: "Adjuster / placement",
  moveIn: "Move-in date",
  length: "Length of stay",
  household: "Household",
  pets: "Pets",
  space: "Home of interest",
  message: "Message",
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof raw.company === "string" && raw.company.trim()) return NextResponse.json({ ok: true });

  const data = Object.fromEntries(FIELDS.map((f) => [f, String(raw[f] ?? "").slice(0, 2000).trim()])) as Record<(typeof FIELDS)[number], string>;
  if (!data.name || !data.phone || !data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return NextResponse.json({ error: "Please include your name, phone and a valid email." }, { status: 400 });
  }

  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL, INQUIRY_WEBHOOK_URL } = process.env;
  const tasks: Promise<Response>[] = [];

  if (RESEND_API_KEY && INQUIRY_TO_EMAIL) {
    const rows = FIELDS.filter((f) => data[f])
      .map((f) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${LABELS[f]}</td><td style="padding:4px 0">${esc(data[f])}</td></tr>`)
      .join("");
    const urgent = data.reason === "insurance" ? "🏠 INSURANCE " : "";
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: INQUIRY_FROM_EMAIL || "Nestwell Website <onboarding@resend.dev>",
          to: INQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: data.email,
          subject: `${urgent}New inquiry: ${data.name}${data.moveIn ? ` (move-in ${data.moveIn})` : ""}`,
          html: `<h2 style="font-family:Georgia,serif">New website inquiry</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
        }),
      }),
    );
  }

  if (INQUIRY_WEBHOOK_URL) {
    const [first, ...rest] = data.name.split(" ");
    tasks.push(
      fetch(INQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, firstName: first, lastName: rest.join(" "), source: "staynestwell.com" }),
      }),
    );
  }

  if (!tasks.length) {
    console.error("Inquiry form is not configured: set RESEND_API_KEY + INQUIRY_TO_EMAIL or INQUIRY_WEBHOOK_URL.");
    return NextResponse.json({ error: "Our form is temporarily unavailable. Please call or email us directly." }, { status: 503 });
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("Inquiry delivery failed", results);
    return NextResponse.json({ error: "We couldn't send that just now. Please try again or call us." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
