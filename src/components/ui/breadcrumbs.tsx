import { StructuredData } from "./structured-data";
import { site } from "@/const/site";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ parent, current }: { parent: { href: string; label: string }; current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      {site.url && <StructuredData value={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: parent.label, item: new URL(parent.href, site.url).href },
        { "@type": "ListItem", position: 3, name: current },
      ] }} />}
      <ol>
        <li><Link href="/">Home</Link><ChevronRight size={14} aria-hidden /></li>
        <li><Link href={parent.href}>{parent.label}</Link><ChevronRight size={14} aria-hidden /></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
