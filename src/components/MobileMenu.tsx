"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Toggles the main nav on phones. Closes on navigation and on Escape, and locks page scroll while open.
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const nav = document.getElementById("mainnav");
    nav?.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <button type="button" className="menubtn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mainnav" onClick={() => setOpen((o) => !o)}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
        {open ? <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /> : <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
      </svg>
    </button>
  );
}
