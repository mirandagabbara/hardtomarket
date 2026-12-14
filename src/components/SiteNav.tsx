import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { audienceLinks, serviceLinks } from "@/content/nav";

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ marginLeft: 6 }}>
    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Dropdown({ label, href, items, active, path, footer }: { label: string; href: string; items: typeof serviceLinks; active: boolean; path: string; footer?: { href: string; label: string } }) {
  return (
    <div className="dd">
      <Link href={href} className={active ? "navlink is-active" : "navlink"} aria-haspopup="true" aria-current={path === href ? "page" : undefined}>
        {label}
        <Chevron />
      </Link>
      <div className="ddm">
        <div className="ddm-panel">
          {items.map((it) => (
            <Link key={it.href} className="ddi" href={it.href} aria-current={path === it.href ? "page" : undefined}>
              <span className="ddi-title">
                {it.label}
                {path === it.href ? <span aria-hidden="true" className="ddi-dot" /> : null}
              </span>
              <span className="ddi-sub">{it.sub}</span>
            </Link>
          ))}
          {footer ? (
            <Link className="ddi ddi-all" href={footer.href}>
              {footer.label}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** path: the current page's path, used for active states. */
export function SiteNav({ path, transparent = false }: { path: string; transparent?: boolean }) {
  const top = (href: string) => (path === href || path.startsWith(href + "/") ? "navlink is-active" : "navlink");
  return (
    <header className="site-header" style={transparent ? undefined : { background: "#08090A" }}>
      <div className="wrap site-header-row">
        <Logo />
        <Link className="btn btn-red header-book" href="/book-a-call">Book a call</Link>
        <MobileMenu />
        <nav id="mainnav" aria-label="Main" className="mainnav">
          <Dropdown label="Services" href="/services" items={serviceLinks} active={path.startsWith("/services")} path={path} footer={{ href: "/services", label: "All services and where to start" }} />
          <Dropdown label="Who we help" href="/who-we-help/ruo-brands" items={audienceLinks} active={path.startsWith("/who-we-help")} path={path} />
          <Link className={top("/results")} href="/results" aria-current={path === "/results" ? "page" : undefined}>Results</Link>
          <Link className={top("/articles")} href="/articles" aria-current={path === "/articles" ? "page" : undefined}>Articles</Link>
          <Link className="btn btn-red nav-cta" href="/book-a-call">Book a strategy call</Link>
        </nav>
      </div>
    </header>
  );
}
