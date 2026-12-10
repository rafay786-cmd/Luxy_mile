import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/sections/content-blocks";
import { CTASection } from "@/components/sections/cta-section";
import { InteriorHero } from "@/components/sections/interior-hero";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { publishedCaseStudies } from "@/content/case-studies";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedCaseStudies.map(({ slug }) => ({ slug }));
}

async function getStudy(params: Props["params"]) {
  const { slug } = await params;
  return publishedCaseStudies.find((study) => study.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const study = await getStudy(params);
  return pageMetadata(study.title, study.excerpt, `/case-studies/${study.slug}`, study.photo.src);
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getStudy(params);
  return (
    <>
      <div className="container"><Breadcrumbs parent={{ href: "/case-studies", label: "Case Studies" }} current={study.client} /></div>
      <InteriorHero artwork="measurement" eyebrow={study.industry} title={study.title} description={study.excerpt} photo={study.photo} />
      <div className="section container"><div className="reading-column"><ContentBlocks sections={study.sections} /></div></div>
      <section className="section paper"><div className="container"><h2>Results and measurement</h2><dl className="results-grid mt-5">{study.results.map((result) => <div key={result.label}><dt><strong>{result.value}</strong>{result.label}</dt><dd>{result.definition}</dd><dd>{result.period}</dd><dd><small>{result.source}</small></dd></div>)}</dl>{study.testimonial && <figure className="reading-column mt-8"><blockquote>{study.testimonial.quote}</blockquote><figcaption>{study.testimonial.attribution}</figcaption></figure>}</div></section>
      <CTASection />
    </>
  );
}
