import Link from "next/link";
import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Page not found | Hard to Market", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <SiteNav path="/404" />
      <main id="main">
        <section style={{ padding: "clamp(72px, 14vw, 160px) 0 clamp(80px, 15vw, 180px)" }}>
          <div className="wrap">
            <h1 className="h1" style={{ margin: 0, fontFamily: "var(--font-anton), sans-serif", fontWeight: 400, fontSize: 120, lineHeight: 1, textTransform: "uppercase", color: "#FFFFFF" }}>
              <span style={{ background: "#E5141B", color: "#08090A", padding: "0 14px" }}>404</span> Not found.
            </h1>
            <p style={{ margin: "28px 0 0", fontSize: 20, lineHeight: 1.6, color: "#B9BCC3", maxWidth: 560 }}>That page doesn&apos;t exist. Try our services, the article library or book a call.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
              <Link href="/services" className="btn btn-red" style={{ fontSize: 16, padding: "16px 24px" }}>See services</Link>
              <Link href="/articles" className="btn" style={{ color: "#FFFFFF", fontSize: 16, padding: "15px 23px", border: "1px solid #3A3D42" }}>Read articles</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
