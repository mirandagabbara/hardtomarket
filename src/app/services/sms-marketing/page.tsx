import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Sms";

const title = "SMS Marketing for Peptide Brands | Hard to Market";
const description = "Consent-first texts for restocks, launches and order updates, on a provider that accepts research peptide brands.";

export const metadata = buildMetadata({ title, description, path: "/services/sms-marketing", ogTitle: "SMS for peptide brands that customers don\u2019t unsubscribe from." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("SMS for peptide brands that customers don\u2019t unsubscribe from.", "Consent-first texts for restocks, launches and order updates, on a provider that accepts research peptide brands.", "/services/sms-marketing"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Services", "path": "/services"}, {"name": "SMS marketing", "path": "/services/sms-marketing"}]), serviceSchema("SMS marketing", "Consent-first texts for restocks, launches and order updates, on a provider that accepts research peptide brands.", "/services/sms-marketing", "SMS marketing"), faqSchema([{"q": "Is SMS marketing allowed for peptide brands?", "a": "Carriers and SMS providers set their own content rules. We pick a provider that accepts the category and keep messages to orders, products and launches."}, {"q": "What do I need to collect opt-ins?", "a": "A clear checkbox or keyword opt-in with consent wording, plus a record of when each person signed up. We set this up for you."}, {"q": "How many texts a month is right?", "a": "Usually two to six, plus triggered messages like cart reminders. More than that drives opt-outs."}, {"q": "Can customers reply to texts?", "a": "Yes. We set up two-way replies so questions get answered quickly."}])]} />
      <SiteNav path="/services/sms-marketing" />
      <View />
      <SiteFooter />
    </>
  );
}
