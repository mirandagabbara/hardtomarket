import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/Privacy";

const title = "Privacy policy | Hard to Market";
const description = "How Hard to Market collects, uses and protects your information.";

export const metadata = buildMetadata({ title, description, path: "/privacy", ogTitle: "Privacy policy" });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Privacy policy", "How Hard to Market collects, uses and protects your information.", "/privacy"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Privacy policy", "path": "/privacy"}])]} />
      <SiteNav path="/privacy" />
      <View />
      <SiteFooter />
    </>
  );
}
