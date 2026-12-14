import Link from "next/link";
import { Fragment, type ReactNode } from "react";

// Renders the article body markup: blank line = paragraph, "- " = bullet, [text](/path) = link.
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    out.push(href.startsWith("/") ? <Link key={m.index} href={href}>{label}</Link> : <a key={m.index} href={href} target="_blank" rel="noopener">{label}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function RichText({ body }: { body: string }) {
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        const bullets = lines.filter((l) => l.startsWith("- "));
        if (bullets.length && bullets.length === lines.length) {
          return <ul key={i}>{bullets.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
        }
        if (bullets.length) {
          const lead = lines.filter((l) => !l.startsWith("- "));
          return (
            <Fragment key={i}>
              <p>{inline(lead.join(" "))}</p>
              <ul>{bullets.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>
            </Fragment>
          );
        }
        return <p key={i}>{inline(b.replace(/\n/g, " "))}</p>;
      })}
    </>
  );
}

export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
