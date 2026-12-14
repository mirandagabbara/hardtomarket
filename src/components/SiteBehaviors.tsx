"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Small behaviours for pages converted from the design: tab panels and forms.
// Each tab state is pre-rendered as a section with data-vgroup/data-variant; buttons with data-show switch between them.
function show(group: string, variant: string) {
  document.querySelectorAll<HTMLElement>(`[data-vgroup="${group}"]`).forEach((el) => {
    el.hidden = el.getAttribute("data-variant") !== variant;
  });
}

type Data = Record<string, string | string[]>;

function collect(root: Element): Data {
  const data: Data = {};
  root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((f) => {
    if (!f.name) return;
    if (f instanceof HTMLInputElement && f.type === "checkbox") {
      if (f.checked) ((data[f.name] = (data[f.name] as string[]) || []) as string[]).push(f.value);
    } else data[f.name] = f.value.trim();
  });
  return data;
}

// Until the email API is switched on, open the visitor's email app with the details filled in.
function mailFallback(type: string, d: Data) {
  const subject = type === "newsletter" ? "Subscribe me to new guides" : "Pricing request" + (d.store ? `: ${d.store}` : "");
  const lines = type === "newsletter"
    ? [`Please add ${d.email} to the Hard to Market guides list.`]
    : [`Name: ${d.name || ""}`, `Email: ${d.email || ""}`, `Store: ${d.store || ""}`, `Monthly budget: ${d.budget || ""}`, `Services: ${((d.services as string[]) || []).join(", ")}`, "", String(d.notes || "")];
  window.location.href = `mailto:team@hardtomarket.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

function retitle(group: string) {
  const done = document.querySelector(`[data-vgroup="${group}"][data-variant="done"]`);
  if (!done) return;
  const walker = document.createTreeWalker(done, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walker.nextNode())) {
    const t = (n.nodeValue || "").trim();
    if (t === "Request sent") n.nodeValue = "Almost done";
    else if (t.startsWith("Subscribed.")) n.nodeValue = "Almost done. Hit Send in the email that just opened.";
  }
  if (group === "pricing") {
    const ps = done.querySelectorAll("p");
    const p = ps[ps.length - 1];
    if (p) p.textContent = "Your email app opened with the details filled in. Hit Send and we’ll reply with a scoped quote. No email app? Write to team@hardtomarket.com.";
  }
}

function wire(group: string, type: string, buttonText: string) {
  const form = document.querySelector(`[data-vgroup="${group}"][data-variant="form"]`);
  if (!form || form.hasAttribute("data-wired")) return;
  form.setAttribute("data-wired", "1");
  const btn = Array.from(form.querySelectorAll("button")).find((b) => b.textContent?.trim() === buttonText);
  if (!btn) return;
  const note = document.createElement("p");
  note.setAttribute("role", "alert");
  note.style.cssText = "margin:12px 0 0;font-size:14px;color:#FF4A4F";
  btn.insertAdjacentElement("afterend", note);
  btn.addEventListener("click", async (e) => {
    e.preventDefault();
    const d = collect(form);
    note.textContent = "";
    if (!d.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email))) { note.textContent = "Enter a valid email address."; return; }
    if (type === "pricing" && !d.name) { note.textContent = "Enter your name."; return; }
    btn.disabled = true;
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type, page: location.pathname, ...d }) });
      if (!r.ok) throw new Error();
      show(group, "done");
    } catch {
      mailFallback(type, d);
      show(group, "done");
      retitle(group);
    } finally {
      btn.disabled = false;
    }
  });
}

export function SiteBehaviors() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as Element | null)?.closest?.("[data-show]");
      if (!b) return;
      const [group, ...rest] = (b.getAttribute("data-show") || "").split(":");
      const variant = rest.join(":");
      show(group, variant);
      const next = document.querySelector<HTMLElement>(`[data-vgroup="${group}"]:not([hidden]) [data-show="${group}:${variant}"]`);
      next?.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    wire("pricing", "pricing", "Request pricing");
    wire("news", "newsletter", "Subscribe");
  }, [pathname]);

  return null;
}
