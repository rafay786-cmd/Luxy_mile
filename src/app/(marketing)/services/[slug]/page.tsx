import { StructuredData } from "@/components/ui/structured-data";
import { site } from "@/const/site";
import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/sections/content-blocks";
import { CTASection } from "@/components/sections/cta-section";
import { FAQAccordion } from "@/components/sections/faq";
import { InteriorHero } from "@/components/sections/interior-hero";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { StrategyButton } from "@/components/ui/button";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const service = await getService(params);
  return pageMetadata(service.title, service.summary, `/services/${service.slug}`, service.photo.src);
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  return (
    <>
      {site.url && <StructuredData value={{ "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.summary, provider: { "@type": "Organization", name: site.name, url: site.url }, url: new URL(`/services/${service.slug}`, site.url).href }} />}
      <div className="container"><Breadcrumbs parent={{ href: "/services", label: "Services" }} current={service.shortTitle} /></div>
      <InteriorHero artwork="dispatch" eyebrow={service.title} title={service.headline} description={service.intro} photo={service.photo}><StrategyButton label={service.cta} /></InteriorHero>
      <div className="section container"><div className="reading-column"><ContentBlocks sections={service.deliverables} /></div></div>
      <FAQAccordion items={service.faqs} />
      <CTASection />
    </>
  );
}
