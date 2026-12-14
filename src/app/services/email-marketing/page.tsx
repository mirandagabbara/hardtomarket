import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Email";

const title = "Email Marketing for Peptide Brands, 30+ Flows | Hard to Market";
const description = "Move to a provider that accepts peptides and switch on 30+ automated flows that nurture, convert and win customers back.";

export const metadata = buildMetadata({ title, description, path: "/services/email-marketing", ogTitle: "Email marketing for peptide brands, on a provider that wants you." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Email marketing for peptide brands, on a provider that wants you.", "Move to a provider that accepts peptides and switch on 30+ automated flows that nurture, convert and win customers back.", "/services/email-marketing"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Services", "path": "/services"}, {"name": "Email marketing", "path": "/services/email-marketing"}]), serviceSchema("Email marketing", "Move to a provider that accepts peptides and switch on 30+ automated flows that nurture, convert and win customers back.", "/services/email-marketing", "Email marketing"), faqSchema([{"q": "Which email platforms work for peptide brands?", "a": "It depends on each provider’s current acceptable use policy, and those change. We check before migrating anything and keep a backup of your list."}, {"q": "Will I lose subscribers when we migrate?", "a": "No. We export everything, warm the new sending domain gradually and keep a full backup."}, {"q": "How often should a peptide brand send email?", "a": "Most brands do well with one or two campaigns a week plus automated flows. We set the pace by engagement rather than a fixed calendar."}, {"q": "Do you write and design the emails?", "a": "Yes. Copy, design, setup and reporting are all included."}])]} />
      <SiteNav path="/services/email-marketing" />
      <View />
      <SiteFooter />
    </>
  );
}
