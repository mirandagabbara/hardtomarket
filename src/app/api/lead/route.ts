import { NextResponse } from "next/server";

// Sends form leads to team@hardtomarket.com.
// Works with either RESEND_API_KEY (Resend) or WEB3FORMS_ACCESS_KEY (Web3Forms), whichever is set in Vercel.
// With neither set it returns 503 and the page falls back to the visitor's email app or Calendly.
const esc = (v: unknown) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);
const FIELDS = ["type", "name", "email", "phone", "store", "budget", "services", "notes", "page"] as const;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const email = String(body.email || "").trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 200) return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  const clean: Record<string, string> = {};
  for (const k of FIELDS) {
    const v = body[k];
    if (v == null || v === "") continue;
    clean[k] = (Array.isArray(v) ? v.join(", ") : String(v)).slice(0, 2000);
  }
  const subject = `${clean.type || "New lead"}: ${clean.name || email}${clean.store ? ` (${clean.store})` : ""}`;
  const to = process.env.LEAD_TO || "team@hardtomarket.com";

  if (process.env.RESEND_API_KEY) {
    const rows = Object.entries(clean).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555"><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("");
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.LEAD_FROM || "Hard to Market <site@hardtomarket.com>", to: [to], reply_to: email, subject, html: `<h2>${esc(subject)}</h2><table>${rows}</table>` }),
    });
    return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Send failed" }, { status: 502 });
  }

  if (process.env.WEB3FORMS_ACCESS_KEY) {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: process.env.WEB3FORMS_ACCESS_KEY, subject, from_name: "hardtomarket.com", replyto: email, ...clean }),
    });
    return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Send failed" }, { status: 502 });
  }

  return NextResponse.json({ error: "Lead delivery is not configured" }, { status: 503 });
}
