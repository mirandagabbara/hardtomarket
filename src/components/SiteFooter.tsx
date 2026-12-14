import Link from "next/link";
import { Logo } from "./Logo";
import { audienceLinks, serviceLinks } from "@/content/nav";

const year = 2026;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols footer-grid">
          <div>
            <Logo />
            <p className="footer-blurb">Paid ads, email, SMS and affiliate marketing for research peptide brands and other high-risk categories.</p>
            <p className="footer-blurb"><a href="mailto:team@hardtomarket.com">team@hardtomarket.com</a></p>
          </div>
          <div className="footer-col">
            <div className="footer-head">Services</div>
            {serviceLinks.map((l) => <Link key={l.href} className="navlink" href={l.href}>{l.label}</Link>)}
          </div>
          <div className="footer-col">
            <div className="footer-head">Who we help</div>
            {audienceLinks.map((l) => <Link key={l.href} className="navlink" href={l.href}>{l.label}</Link>)}
          </div>
          <div className="footer-col">
            <div className="footer-head">Company</div>
            <Link className="navlink" href="/results">Results</Link>
            <Link className="navlink" href="/articles">Articles</Link>
            <Link className="navlink" href="/glossary">Glossary</Link>
            <Link className="navlink" href="/book-a-call">Contact</Link>
          </div>
        </div>
        <div className="footer-legal">
          <p>Hard to Market is a marketing agency. We don&apos;t sell peptides or make claims about them. Platforms make their own enforcement decisions and results vary. © {year} Hard to Market</p>
          <div className="footer-legal-links">
            <Link className="navlink" href="/privacy">Privacy policy</Link>
            <Link className="navlink" href="/terms">Terms of service</Link>
            <Link className="navlink" href="/sms-terms">SMS terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
