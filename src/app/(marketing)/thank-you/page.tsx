import { cookies } from "next/headers";
import { receiptCookie } from "@/const/contact";
import type { Metadata } from "next";
import { InteriorHero } from "@/components/sections/interior-hero";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Thank You", robots: { index: false, follow: false } };

export default async function ThankYouPage() {
  const received = (await cookies()).get(receiptCookie)?.value === "1";
  if (!received) return <InteriorHero artwork="envelope" title="Ready to talk about growth?"><ButtonLink href="/contact">Contact Luxy Miles</ButtonLink></InteriorHero>;
  return <InteriorHero artwork="envelope" title="Thank you for getting in touch." description="We’ve received your enquiry. We’ll review the details you shared and follow up using your work email."><ButtonLink href="/insights" variant="secondary">Explore Our Insights</ButtonLink></InteriorHero>;
}
