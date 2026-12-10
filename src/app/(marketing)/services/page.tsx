import { CTASection } from "@/components/sections/cta-section";
import { FAQAccordion } from "@/components/sections/faq";
import { InteriorHero } from "@/components/sections/interior-hero";
import { Process } from "@/components/sections/process";
import { ServicesGrid } from "@/components/sections/services-grid";
import { StrategyButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/heading";
import { photos } from "@/const/photos";
import { serviceFaqs } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Marketing Services", "Explore search advertising, SEO, websites, lead automation, and reputation services for ground transportation operators.", "/services", photos.seo.src);

export default function ServicesPage() {
  return (
    <>
      <InteriorHero artwork="dispatch" eyebrow="Services" title="From being found to being booked." description="Connect the ways customers find you with the pages, people, and processes that move an enquiry forward." photo={photos.seo}><StrategyButton /></InteriorHero>
      <ServicesGrid />
      <section className="section container">
        <SectionHeading title="Start where the opportunity is." description="Some operators need a reliable way to capture demand now. Others are ready to build a stronger presence across their markets." />
        <div className="why-grid">
          <div><h3>Build the foundation</h3><p className="muted">Focus on a priority service or market. Pair search campaigns with a clear landing page, reliable tracking, and a quote handoff your team can manage.</p></div>
          <div><h3>Grow across services and markets</h3><p className="muted">Combine paid search, organic visibility, and better follow-up. Use booking data to decide where to put more budget and where to improve the customer experience.</p></div>
        </div>
      </section>
      <Process />
      <FAQAccordion items={serviceFaqs} />
      <CTASection />
    </>
  );
}
