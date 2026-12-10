import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { Service } from "@/types/content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card" data-motion-reveal data-motion-card>
      <Link href={`/services/${service.slug}`} className="service-card-link">
        <Photo photo={service.photo} decorative sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw" />
        <div className="service-card-copy"><h3>{service.title}</h3><p>{service.summary}</p></div>
      </Link>
    </article>
  );
}
