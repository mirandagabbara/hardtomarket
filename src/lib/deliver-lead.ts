import { track } from "@vercel/analytics";

/** Posts a lead to /api/lead, then to Web3Forms from the browser when the API hands back a payload. Returns true if delivered. */
export async function sendLead(body: Record<string, unknown>): Promise<boolean> {
  try {
    const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) return false;
    const data = (await r.json().catch(() => ({}))) as { ok?: boolean; w3?: Record<string, unknown> };
    if (!data.ok) return false;
    if (data.w3) {
      const w = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data.w3) });
      const j = (await w.json().catch(() => ({}))) as { success?: boolean };
      if (!w.ok || !j.success) return false;
    }
    try { track("Lead", { type: String(body.type || "") }); } catch {}
    return true;
  } catch {
    return false;
  }
}
