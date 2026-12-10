import { ArticleCard } from "@/components/cards/article-card";
import { InsightsLibrary } from "@/components/cards/insights-library";
import { CTASection } from "@/components/sections/cta-section";
import { InteriorHero } from "@/components/sections/interior-hero";
import { SectionHeading } from "@/components/ui/heading";
import { articles } from "@/content/articles";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Insights for Transportation Operators", "Practical articles about search, website conversion, and lead follow-up for limo and ground transportation operators.", "/insights");

export default function InsightsPage() {
  return (
    <>
      <InteriorHero artwork="notebook" eyebrow="Insights" title="Practical advice for the road ahead." description="Ideas you can use to improve search campaigns, turn more website visits into enquiries, and give every quote a fair chance." />
      <section className="section container">
        <div className="featured-article"><SectionHeading title="Featured article" /><ArticleCard article={articles[0]} row /></div>
        <SectionHeading title="Browse articles" />
        <InsightsLibrary articles={articles} />
      </section>
      <CTASection />
    </>
  );
}
