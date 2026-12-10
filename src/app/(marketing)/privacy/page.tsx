import Link from "next/link";
import { ContentBlocks } from "@/components/sections/content-blocks";
import { InteriorHero } from "@/components/sections/interior-hero";
import { analyticsPrivacy, privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/const/site";


export const metadata = pageMetadata("Privacy Policy", "How we handle information you share with Luxy Miles.", "/privacy");

export default function LegalPage() {
  return <><InteriorHero artwork="notebook" title="Privacy Policy" /><div className="section container"><div className="reading-column"><ContentBlocks sections={site.analyticsId ? [...privacy, analyticsPrivacy] : privacy} /><Link className="text-link mt-5 inline-block" href="/contact">Contact Luxy Miles</Link></div></div></>;
}
