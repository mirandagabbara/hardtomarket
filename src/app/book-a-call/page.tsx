import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/BookACall";

const title = "Book a Peptide Marketing Strategy Call | Hard to Market";
const description = "A free 30-minute call. We review your store and accounts first, then tell you where to start. Or request pricing.";

export const metadata = buildMetadata({ title, description, path: "/book-a-call", ogTitle: "Book a strategy call." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Book a strategy call.", "A free 30-minute call. We review your store and accounts first, then tell you where to start. Or request pricing.", "/book-a-call", "ContactPage"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Book a call", "path": "/book-a-call"}]), faqSchema([{"q": "Is the call really free?", "a": "Yes. Thirty minutes, no obligation. If we can help, we'll send a written proposal afterwards."}, {"q": "What should I have ready?", "a": "Your store URL, a rough monthly budget and any ad rejections or account warnings you've had. Screenshots help."}])]} />
      <SiteNav path="/book-a-call" />
      <View />
      <SiteFooter />
    </>
  );
}
