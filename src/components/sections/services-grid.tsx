import { services } from "@/content/services";
import { ServiceCard } from "@/components/cards/service-card";
import { SectionHeading } from "@/components/ui/heading";

export function ServicesGrid() {
  return (
    <section className="section ice">
      <div className="container">
        <SectionHeading eyebrow="What we do" title="Marketing built for your operation." description="Reach the right customers, make it easier to request a quote, and give your team a clear way to follow up." />
        <div className="service-grid">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </div>
    </section>
  );
}
