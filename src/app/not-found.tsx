import { InteriorHero } from "@/components/sections/interior-hero";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return <InteriorHero artwork="cityCorner" title="We couldn’t find that page." description="The address may have changed. Explore our services to find what you were looking for."><ButtonLink href="/services">Explore Our Services</ButtonLink></InteriorHero>;
}
