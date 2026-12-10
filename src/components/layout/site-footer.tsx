import { AnalyticsPreferences } from "./analytics-preferences";
import Link from "next/link";
import { Brand } from "@/components/ui/brand";
import { legalLinks, navigation, phoneHref, site } from "@/const/site";
import { services } from "@/content/services";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid" data-motion-reveal="stagger">
          <div><Brand /><p>{site.description}</p></div>
          <nav aria-label="Footer navigation"><h2>Explore</h2>{navigation.slice(1).map(({ href, label }) => <Link href={href} key={href}>{label}</Link>)}</nav>
          <nav aria-label="Footer services"><h2>Services</h2>{services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}>{service.shortTitle}</Link>)}</nav>
          <div><h2>Get in touch</h2><Link href="/contact#enquiry">Tell us about your business</Link>{site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}{phoneHref && <a href={phoneHref}>{site.phone}</a>}{site.linkedin && <a href={site.linkedin}>LinkedIn</a>}</div>
        </div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} Luxy Miles</p><nav aria-label="Legal">{legalLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}</nav></div>
        {site.analyticsId && <AnalyticsPreferences id={site.analyticsId} />}
      </div>
    </footer>
  );
}
