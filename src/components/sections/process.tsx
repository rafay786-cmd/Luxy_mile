import { processSteps } from "@/content/home";
import { EditorialArtwork } from "@/components/ui/editorial-artwork";
import { SectionHeading } from "@/components/ui/heading";
import { Search, Layers, SlidersHorizontal, TrendingUp } from "lucide-react";

const icons = [Search, Layers, SlidersHorizontal, TrendingUp];

export function Process() {
  return (
    <section className="section container">
      <div className="process-intro">
        <SectionHeading eyebrow="How we work" title="From first enquiry to booked trip." />
        <EditorialArtwork name="route" className="process-drawing" />
      </div>
      <ol className="process-grid">
        {processSteps.map((step, index) => {
          const Icon = icons[index];
          return <li key={step.title} data-motion-reveal><span className="process-icon"><Icon size={21} aria-hidden /></span><h3>{step.title}</h3><p className="muted">{step.description}</p></li>;
        })}
      </ol>
    </section>
  );
}
