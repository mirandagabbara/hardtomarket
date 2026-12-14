import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Terms";

const title = "Terms of service | Hard to Market";
const description = "The terms that govern use of hardtomarket.com and Hard to Market services.";

export const metadata = buildMetadata({ title, description, path: "/terms", ogTitle: "Terms of service" });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Terms of service", "The terms that govern use of hardtomarket.com and Hard to Market services.", "/terms"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Terms of service", "path": "/terms"}])]} />
      <SiteNav path="/terms" />
      <View />
      <SiteFooter />
    </>
  );
}
