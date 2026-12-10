import { ContactForm } from "@/components/forms/contact-form";
import { ButtonLink } from "@/components/ui/button";
import { EditorialArtwork } from "@/components/ui/editorial-artwork";
import { Eyebrow } from "@/components/ui/heading";
import { phoneHref, site } from "@/const/site";
import { pageMetadata } from "@/lib/metadata";
import { getDeliverySettings } from "@/server/enquiries";

export const metadata = pageMetadata("Contact and Strategy Calls", "Tell Luxy Miles about your transportation business and the work you want to book.", "/contact");
export const dynamic = "force-dynamic";

export default function ContactPage() {
  return (
    <section className="section contact-page">
      <div className="container contact-grid">
        <div>
          <div className="contact-intro" data-motion-hero>
            <Eyebrow>Contact</Eyebrow>
            <h1>Let’s talk about the work you want to book.</h1>
            <p>Tell us where you operate, what you drive, and what’s getting in the way of more bookings. We’ll use that to prepare for a conversation about where to start.</p>
            {site.bookingUrl && <ButtonLink href={site.bookingUrl}>Choose a Call Time</ButtonLink>}
            {(site.email || phoneHref) && <div className="contact-links">{site.email && <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>}{phoneHref && <a className="text-link" href={phoneHref}>{site.phone}</a>}</div>}
          </div>
          <EditorialArtwork name="dispatch" className="contact-drawing" />
        </div>
        <ContactForm configured={!!getDeliverySettings()} />
      </div>
    </section>
  );
}
