import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Services";

const title = "Peptide Marketing Services: Ads, Email, SMS, Affiliate | Hard to Market";
const description = "RUO ads, 30+ email flows, consent-first SMS and tracked affiliate programs for peptide brands. See what's included and request pricing.";

export const metadata = buildMetadata({ title, description, path: "/services", ogTitle: "Four channels, built for a restricted category." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Four channels, built for a restricted category.", "RUO ads, 30+ email flows, consent-first SMS and tracked affiliate programs for peptide brands. See what's included and request pricing.", "/services"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Services", "path": "/services"}])]} />
      <SiteNav path="/services" />
      <View />
      <SiteFooter />
    </>
  );
}
