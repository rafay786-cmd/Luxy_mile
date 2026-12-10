import { StructuredData } from "@/components/ui/structured-data";
import { site } from "@/const/site";
import { CarFront, ChartNoAxesCombined, Route } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { CTASection } from "@/components/sections/cta-section";
import { GrowthPreview } from "@/components/sections/growth-preview";
import { Process } from "@/components/sections/process";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ButtonLink, StrategyButton } from "@/components/ui/button";
import { EditorialArtwork } from "@/components/ui/editorial-artwork";
import { Eyebrow, SectionHeading } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/const/photos";
import { articles } from "@/content/articles";
import { differentiators, trustStatements } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Marketing for Limo & Transportation Operators", "Luxy Miles helps limo, black car, and group transportation businesses attract qualified enquiries and win more direct bookings.", "/", photos.hero.src);

const trustIcons = [CarFront, ChartNoAxesCombined, Route];

export default function HomePage() {
  return (
    <>
      {site.url && <StructuredData value={{ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: site.name, url: site.url, description: site.description }, { "@type": "WebSite", name: site.name, url: site.url }] }} />}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-intro">
            <EditorialArtwork name="terminal" className="home-hero-drawing" />
            <div className="home-hero-copy" data-motion-hero>
              <Eyebrow>Growth marketing for ground transportation</Eyebrow>
              <h1>Win more direct bookings.</h1>
              <p>Luxy Miles helps limousine, black car, and group transportation operators attract the right customers, convert more enquiries, and see what drives bookings.</p>
              <div className="button-row">
                <StrategyButton />
                <ButtonLink href="/services" variant="secondary">Explore Our Services</ButtonLink>
              </div>
            </div>
          </div>
          <Photo photo={photos.hero} className="home-hero-photo" sizes="(max-width: 767px) 92vw, (max-width: 1350px) 53vw, 700px" preload />
        </div>
      </section>

      <section className="trust-strip" aria-label="What you can expect">
        <ul className="container" data-motion-reveal="stagger">
          {trustStatements.map((statement, index) => {
            const Icon = trustIcons[index];
            return <li key={statement}><Icon size={20} aria-hidden />{statement}</li>;
          })}
        </ul>
      </section>

      <section className="section container positioning-wrap">
        <div className="positioning">
          <Photo photo={photos.positioning} decorative sizes="(max-width: 767px) 90vw, (max-width: 1350px) 52vw, 700px" />
          <div className="positioning-copy" data-motion-reveal>
            <h2>Your marketing should understand how your fleet makes money.</h2>
            <p>Airport runs, executive travel, and group charters have different margins, demand, and booking windows. We build around what works for your operation.</p>
            <ButtonLink href="/services" variant="light">See Our Services</ButtonLink>
          </div>
        </div>
      </section>

      <ServicesGrid />
      <Process />
      <GrowthPreview />

      <section className="section container why-grid">
        <SectionHeading eyebrow="Why Luxy Miles" title="A partner who understands the trip." />
        <dl data-motion-reveal="stagger">{differentiators.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
      </section>

      <section className="section container insights-preview">
        <div className="section-title-row">
          <SectionHeading eyebrow="Insights" title="Practical advice for operators." />
          <ButtonLink href="/insights" variant="secondary">View All Insights</ButtonLink>
        </div>
        {articles.slice(0, 3).map((article) => <ArticleCard article={article} row key={article.slug} />)}
      </section>
      <CTASection />
    </>
  );
}
