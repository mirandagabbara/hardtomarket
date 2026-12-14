import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/SmsTerms";

const title = "SMS terms | Hard to Market";
const description = "Terms for the Hard to Market text message program: frequency, costs, STOP and HELP.";

export const metadata = buildMetadata({ title, description, path: "/sms-terms", ogTitle: "SMS terms" });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("SMS terms", "Terms for the Hard to Market text message program: frequency, costs, STOP and HELP.", "/sms-terms"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "SMS terms", "path": "/sms-terms"}])]} />
      <SiteNav path="/sms-terms" />
      <View />
      <SiteFooter />
    </>
  );
}
