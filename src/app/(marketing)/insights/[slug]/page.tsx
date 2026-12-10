import { StructuredData } from "@/components/ui/structured-data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/cards/article-card";
import { CTASection } from "@/components/sections/cta-section";
import { InteriorHero } from "@/components/sections/interior-hero";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/heading";
import { site } from "@/const/site";
import { articles } from "@/content/articles";
import { articleBodies } from "@/content/insights/bodies";
import { services } from "@/content/services";
import { dateLabel, pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const article = await getArticle(params);
  const metadata = pageMetadata(article.title, article.excerpt, `/insights/${article.slug}`, article.photo.src);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: article.publishedAt } };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const Body = articleBodies[article.slug];
  const service = services.find(({ slug }) => slug === article.relatedService);
  const articleSchema = site.url && {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: article.title, description: article.excerpt,
    datePublished: article.publishedAt, author: { "@type": "Organization", name: article.author },
    image: new URL(article.photo.src, site.url).href,
  };

  return (
    <>
      {articleSchema && <StructuredData value={articleSchema} />}
      <div className="container"><Breadcrumbs parent={{ href: "/insights", label: "Insights" }} current={article.title} /></div>
      <InteriorHero artwork="notebook" eyebrow={article.category} title={article.title} description={article.excerpt} photo={article.photo}>
        <p className="article-meta">By {article.author}<time dateTime={article.publishedAt}>{dateLabel(article.publishedAt)}</time><span>{article.minutes} min read</span></p>
      </InteriorHero>
      <div className="section container article-layout">
        <nav aria-label="In this article" className="table-of-contents"><h2>In this article</h2><ol>{article.topics.map((title, index) => <li key={title}><a className="text-link" href={`#topic-${index + 1}`}>{title}</a></li>)}</ol></nav>
        <div className="article-body">
          <Body />
          {service && <p className="mt-6"><Link className="text-link" href={`/services/${service.slug}`}>Explore {service.shortTitle}</Link></p>}
        </div>
      </div>
      <section className="section ice"><div className="container"><SectionHeading title="Related reading" /><div className="service-grid">{articles.filter(({ slug }) => slug !== article.slug).slice(0, 3).map((item) => <ArticleCard key={item.slug} article={item} />)}</div></div></section>
      <CTASection />
    </>
  );
}
