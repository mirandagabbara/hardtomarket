import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SiteBehaviors } from "@/components/SiteBehaviors";
import { AiReferral } from "@/components/AiReferral";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const archivo = localFont({
  src: "../fonts/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["system-ui", "-apple-system", "Helvetica Neue", "Arial"],
  adjustFontFallback: "Arial",
});
const anton = localFont({
  src: "../fonts/anton-latin-400-normal.woff2",
  variable: "--font-anton",
  weight: "400",
  display: "swap",
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});
const serif = localFont({
  src: "../fonts/source-serif-4-latin-wght-normal.woff2",
  variable: "--font-serif",
  weight: "200 900",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: site.name,
  description: site.description,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: "Hard to Market guides" }] } },
  appleWebApp: { title: site.name, statusBarStyle: "black-translucent" },
  other: { "msapplication-TileColor": "#08090A" },
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${archivo.variable} ${anton.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {children}
        <SiteBehaviors />
        <Analytics />
        <SpeedInsights />
        <AiReferral />
      </body>
    </html>
  );
}
