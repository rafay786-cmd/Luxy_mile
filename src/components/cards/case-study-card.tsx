import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { CaseStudy } from "@/types/content";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const result = study.results[0];
  return (
    <article className="article-card" data-motion-reveal data-motion-card>
      <Photo photo={study.photo} decorative sizes="(max-width: 639px) 90vw, 400px" />
      <div className="article-copy">
        <p className="eyebrow">{study.industry}</p>
        <h3><Link href={`/case-studies/${study.slug}`}>{study.title}</Link></h3>
        <p>{study.client}</p>
        <p className="muted">{study.excerpt}</p>
        {result && <p><strong>{result.value} {result.label}</strong> · {result.period}</p>}
      </div>
    </article>
  );
}
