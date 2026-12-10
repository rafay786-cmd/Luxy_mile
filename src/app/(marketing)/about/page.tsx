import { CTASection } from "@/components/sections/cta-section";
import { InteriorHero } from "@/components/sections/interior-hero";
import { Process } from "@/components/sections/process";
import { SectionHeading } from "@/components/ui/heading";
import { photos } from "@/const/photos";
import { differentiators } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About Luxy Miles", "Meet the agency built around the way ground transportation operators grow.", "/about", photos.automation.src);

export default function AboutPage() {
  return (
    <>
      <InteriorHero artwork="cityCorner" eyebrow="About Luxy Miles" title="Marketing that understands the business behind every trip." description="Luxy Miles helps limousine, black car, and group transportation operators win work their fleets are equipped to serve." photo={photos.automation} />
      <section className="section container why-grid">
        <SectionHeading title="Ground transportation has its own economics." description="Pricing, availability, and lead time all change with the trip. We start with those operating details and use them to guide the marketing." />
        <dl>{differentiators.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
      </section>
      <div className="paper"><Process /></div>
      <CTASection />
    </>
  );
}
