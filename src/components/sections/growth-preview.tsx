import { CaseStudyCard } from "@/components/cards/case-study-card";
import { ButtonLink } from "@/components/ui/button";
import { EditorialArtwork } from "@/components/ui/editorial-artwork";
import { SectionHeading } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/const/photos";
import { publishedCaseStudies } from "@/content/case-studies";

export function GrowthPreview() {
  return (
    <section className="section paper">
      <div className="container">
        {publishedCaseStudies.length > 0 ? (
          <>
            <SectionHeading eyebrow="Case studies" title="How operators grew with Luxy Miles." />
            <div className="service-grid">{publishedCaseStudies.slice(0, 3).map((study) => <CaseStudyCard key={study.slug} study={study} />)}</div>
          </>
        ) : (
          <div className="growth-preview">
            <div data-motion-reveal><Photo photo={photos.local} sizes="(max-width: 767px) 90vw, 50vw" /></div>
            <div>
              <SectionHeading title="How we approach growth" description="Start with the trips that make sense for your fleet. Then follow the path from search to quote to confirmed booking so you know where to invest next." />
              <div className="growth-preview-action">
                <ButtonLink href="/case-studies" variant="secondary">See How We Measure Growth</ButtonLink>
                <EditorialArtwork name="measurement" className="growth-drawing" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
