export function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="section-heading" data-motion-reveal>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {description && <p className="muted">{description}</p>}
    </div>
  );
}
