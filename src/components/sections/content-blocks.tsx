import type { ContentSection } from "@/types/content";

export function ContentBlocks({ sections }: { sections: ContentSection[] }) {
  return sections.map(({ title, paragraphs }) => (
    <section className="content-block" data-motion-reveal key={title}>
      <h2>{title}</h2>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </section>
  ));
}
