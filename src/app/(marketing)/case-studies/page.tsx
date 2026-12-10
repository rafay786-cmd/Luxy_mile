import { CaseStudyLibrary } from "@/components/cards/case-study-library";
import { ContentBlocks } from "@/components/sections/content-blocks";
import { CTASection } from "@/components/sections/cta-section";
import { InteriorHero } from "@/components/sections/interior-hero";
import { photos } from "@/const/photos";
import { growthApproach, publishedCaseStudies } from "@/content/case-studies";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Case Studies", "See how Luxy Miles measures growth for transportation businesses.", "/case-studies", photos.local.src);

export default function CaseStudiesPage() {
  return (
    <>
      <InteriorHero artwork="measurement" eyebrow="Case studies" title={publishedCaseStudies.length ? "Growth stories from the road." : "How we measure growth."} description="See what we look at from the moment someone searches for a trip to the moment an operator confirms the booking." photo={photos.local} />
      <div className="section container">
        {publishedCaseStudies.length ? <CaseStudyLibrary studies={publishedCaseStudies} /> : <div className="reading-column"><ContentBlocks sections={growthApproach} /></div>}
      </div>
      <CTASection />
    </>
  );
}
