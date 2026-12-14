"use client";
import Script from "next/script";
import { useRef, useState } from "react";

const CALENDLY = "https://calendly.com/team-hardtomarket/30min";
const SERVICES = ["RUO ads", "Email", "SMS", "Affiliate"];
const BUDGETS = ["Not running ads yet", "Under $5,000", "$5,000 to $15,000", "$15,000 to $50,000", "Over $50,000"];

type Mode = "call" | "pricing";
type Lead = { name: string; email: string; phone: string; store: string; budget: string; services: string[]; notes: string };

function digits(s: string) {
  return s.replace(/\D/g, "");
}

function calendlyUrl(l: Lead) {
  const q = new URLSearchParams({
    hide_gdpr_banner: "1",
    hide_event_type_details: "1",
    primary_color: "e5141b",
    name: l.name,
    email: l.email,
    // Shows in the booking as the answer to your first Calendly question (e.g. "Phone number").
    a1: l.phone,
    a2: [l.store, l.budget, l.services.join(", "), l.notes].filter(Boolean).join(" | "),
  });
  return `${CALENDLY}?${q.toString()}`;
}

function mailto(l: Lead, mode: Mode) {
  const subject = (mode === "call" ? "Strategy call request" : "Pricing request") + (l.store ? `: ${l.store}` : "");
  const body = [`Name: ${l.name}`, `Email: ${l.email}`, `Phone: ${l.phone}`, `Store: ${l.store}`, `Monthly ad budget: ${l.budget}`, `Services: ${l.services.join(", ")}`, "", l.notes].join("\n");
  return `mailto:team@hardtomarket.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

declare global {
  interface Window { Calendly?: { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void } }
}

export function BookingFlow() {
  const [mode, setMode] = useState<Mode>("call");
  const [step, setStep] = useState<"form" | "schedule" | "sent" | "mail">("form");
  const [lead, setLead] = useState<Lead | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const calRef = useRef<HTMLDivElement>(null);

  function mountCalendly(l: Lead) {
    const el = calRef.current;
    if (!el) return;
    el.innerHTML = "";
    if (window.Calendly) window.Calendly.initInlineWidget({ url: calendlyUrl(l), parentElement: el });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const l: Lead = {
      name: String(f.get("name") || "").trim(),
      email: String(f.get("email") || "").trim(),
      phone: String(f.get("phone") || "").trim(),
      store: String(f.get("store") || "").trim(),
      budget: String(f.get("budget") || ""),
      services: f.getAll("services").map(String),
      notes: String(f.get("notes") || "").trim(),
    };
    setError("");
    if (!l.name) return setError("Enter your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(l.email)) return setError("Enter a valid email address.");
    if (digits(l.phone).length < 10) return setError("Enter a phone number we can reach you on.");
    setBusy(true);
    setLead(l);
    let saved = false;
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: mode === "call" ? "Strategy call" : "Pricing request", page: "/book-a-call", ...l }) });
      saved = r.ok;
    } catch {
      saved = false;
    }
    setBusy(false);
    if (mode === "call") {
      setStep("schedule");
      requestAnimationFrame(() => {
        mountCalendly(l);
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      if (!saved) window.sessionStorage?.setItem("htm_lead_unsent", "1");
    } else {
      setStep(saved ? "sent" : "mail");
    }
  }

  return (
    <div id="booking" className="bk-card">
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" onLoad={() => lead && step === "schedule" && mountCalendly(lead)} />
      <div className="bk-steps" aria-hidden="true">
        <span className={step === "form" ? "on" : "done"}>1. Your details</span>
        <span className={step === "form" ? "" : "on"}>{mode === "call" ? "2. Pick a time" : "2. Done"}</span>
      </div>

      {step === "form" ? (
        <form className="bk-form" onSubmit={submit} noValidate>
          <h2 className="bk-title">Tell us about your brand</h2>
          <p className="bk-sub">Takes a minute. We review your store before we talk, so the call is about your business, not a pitch deck.</p>

          <div className="bk-grid">
            <label>Name<input name="name" type="text" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" inputMode="email" required /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(555) 555-5555" required /></label>
            <label>Store URL<input name="store" type="text" autoComplete="url" inputMode="url" placeholder="yourbrand.com" /></label>
          </div>
          <label className="bk-full">Monthly ad budget
            <select name="budget" defaultValue={BUDGETS[0]}>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select>
          </label>
          <fieldset className="bk-fieldset">
            <legend>What do you need help with?</legend>
            <div className="bk-chips">
              {SERVICES.map((s) => (
                <label key={s} className="bk-chip"><input type="checkbox" name="services" value={s} /><span>{s}</span></label>
              ))}
            </div>
          </fieldset>
          <label className="bk-full">Anything we should know?
            <textarea name="notes" rows={3} placeholder="Products, current channels, goals" />
          </label>

          <fieldset className="bk-fieldset">
            <legend>How do you want to continue?</legend>
            <div className="bk-modes" role="radiogroup">
              <label className={mode === "call" ? "bk-mode on" : "bk-mode"}>
                <input type="radio" name="mode" value="call" checked={mode === "call"} onChange={() => setMode("call")} />
                <strong>Book a free call</strong><span>Pick a 30-minute slot next</span>
              </label>
              <label className={mode === "pricing" ? "bk-mode on" : "bk-mode"}>
                <input type="radio" name="mode" value="pricing" checked={mode === "pricing"} onChange={() => setMode("pricing")} />
                <strong>Just send pricing</strong><span>No call. We email a quote</span>
              </label>
            </div>
          </fieldset>

          {error ? <p className="bk-error" role="alert">{error}</p> : null}
          <button type="submit" className="bk-submit" disabled={busy}>{busy ? "Sending..." : mode === "call" ? "Continue to pick a time" : "Send my request"}</button>
          <p className="bk-fine">We only use this to reply to you. See our <a href="/privacy">privacy policy</a>.</p>
        </form>
      ) : null}

      {step === "schedule" && lead ? (
        <div className="bk-schedule">
          <div className="bk-head">
            <h2 className="bk-title">Pick a time, {lead.name.split(" ")[0]}</h2>
            <button type="button" className="bk-back" onClick={() => setStep("form")}>Edit details</button>
          </div>
          <div ref={calRef} className="bk-cal" />
          <p className="bk-fine bk-pad">Calendar not loading? <a href={calendlyUrl(lead)} target="_blank" rel="noopener">Open it in a new tab</a>{typeof window !== "undefined" && window.sessionStorage?.getItem("htm_lead_unsent") ? <> or <a href={mailto(lead, "call")}>email us your details</a></> : null}.</p>
        </div>
      ) : null}

      {step === "sent" ? (
        <div className="bk-done" role="status">
          <div className="bk-check" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.5 12L13 4.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          <h2 className="bk-title">Request sent</h2>
          <p className="bk-sub">We&apos;ll email your quote from team@hardtomarket.com, usually within one business day.</p>
          <button type="button" className="bk-back" onClick={() => { setMode("call"); setStep("form"); }}>Want a call too? Pick a time</button>
        </div>
      ) : null}

      {step === "mail" && lead ? (
        <div className="bk-done" role="status">
          <h2 className="bk-title">One more step</h2>
          <p className="bk-sub">Tap below to send your details from your email app. It&apos;s all filled in.</p>
          <a className="bk-submit" href={mailto(lead, "pricing")}>Email my request</a>
          <p className="bk-fine">Or write to <a href="mailto:team@hardtomarket.com">team@hardtomarket.com</a>.</p>
        </div>
      ) : null}
    </div>
  );
}
