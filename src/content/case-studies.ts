import type { CaseStudy } from "@/types/content";

// Add only client-approved stories and verified results here.
const caseStudies: CaseStudy[] = [];

export const publishedCaseStudies = caseStudies.filter(
  (study) => study.permissionToPublish && study.results.length > 0 &&
    study.results.every((result) => result.verified && result.period && result.source && result.definition),
);

export const growthApproach = [
  { title: "Choose what to measure", paragraphs: ["Agree on a qualified enquiry for each service. Track requests, issued quotes, and confirmed bookings as separate outcomes."] },
  { title: "Find where demand is lost", paragraphs: ["Review search intent, landing pages, and the enquiry handoff. Use any available dispatch and CRM data to understand which requests move forward."] },
  { title: "Compare like with like", paragraphs: ["Read results by route, service, or vehicle type. Document the time period and account for capacity changes, seasonal demand, and changes to pricing."] },
];
