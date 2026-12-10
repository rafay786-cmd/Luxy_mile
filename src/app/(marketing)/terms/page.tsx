import Link from "next/link";
import { ContentBlocks } from "@/components/sections/content-blocks";
import { InteriorHero } from "@/components/sections/interior-hero";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms of Use", "Terms for using the Luxy Miles website.", "/terms");

export default function LegalPage() {
  return <><InteriorHero artwork="notebook" title="Terms of Use" /><div className="section container"><div className="reading-column"><ContentBlocks sections={terms} /><Link className="text-link mt-5 inline-block" href="/contact">Contact Luxy Miles</Link></div></div></>;
}
