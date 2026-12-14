import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";

import { JsonLd } from "@/components/JsonLd";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import View from "@/views/ForTelehealth";

const title = "GLP-1 and Peptide Telehealth Marketing | Hard to Market";
const description = "Patient acquisition for peptide and GLP-1 telehealth: certification, privacy-aware tracking and compliant ads.";

export const metadata = buildMetadata({ title, description, path: "/who-we-help/telehealth", ogTitle: "Patient acquisition for peptide and GLP-1 telehealth programs." });

export default function Page() {
  return (
    <>
      <JsonLd data={[webPageSchema("Patient acquisition for peptide and GLP-1 telehealth programs.", "Patient acquisition for peptide and GLP-1 telehealth: certification, privacy-aware tracking and compliant ads.", "/who-we-help/telehealth"), breadcrumbSchema([{"name": "Home", "path": "/"}, {"name": "Who we help", "path": "/who-we-help/ruo-brands"}, {"name": "Telehealth", "path": "/who-we-help/telehealth"}]), serviceSchema("Patient acquisition for peptide and GLP-1 telehealth programs.", "Patient acquisition for peptide and GLP-1 telehealth: certification, privacy-aware tracking and compliant ads.", "/who-we-help/telehealth", "Telehealth patient acquisition"), faqSchema([{"q": "Do I need LegitScript certification to advertise?", "a": "For prescription and telehealth ads on Google and Meta, usually yes. Requirements change, so we check current policy with you and help prepare the application."}, {"q": "Do you handle HIPAA compliance?", "a": "We set up privacy-aware tracking and use tools that support it, but your legal team owns compliance. We work alongside them."}, {"q": "Do you work with compounding pharmacies?", "a": "Case by case. Book a call and we’ll talk through your setup."}])]} />
      <SiteNav path="/who-we-help/telehealth" />
      <View />
      <SiteFooter />
    </>
  );
}
