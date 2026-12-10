import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteMotion } from "@/components/motion/site-motion";
import { SiteFooter } from "@/components/layout/site-footer";
import { site } from "@/const/site";
import { montserrat } from "@/lib/fonts";
import "@/style/globals.css";

export const metadata: Metadata = {
  title: { default: site.name, template: "%s | Luxy Miles" },
  description: site.description,
  metadataBase: site.url ? new URL(site.url) : undefined,
  robots: { index: site.indexable && Boolean(site.url), follow: site.indexable && Boolean(site.url) },
  openGraph: { type: "website", siteName: site.name },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <SiteMotion />
      </body>
    </html>
  );
}
