import type { ContentSection } from "@/types/content";

export const privacy: ContentSection[] = [
  { title: "Information you choose to share", paragraphs: ["When you send an enquiry, we receive the contact details, business details, and message you provide. Please share business information that helps us respond."] },
  { title: "How enquiries are handled", paragraphs: ["We use your information to respond and discuss the services you requested. Our hosting and email delivery providers may process the information needed to operate the site and deliver your message. If you follow an external scheduling link, that provider's privacy policy applies to information you submit there."] },
  { title: "Questions about your information", paragraphs: ["Use the contact page to ask about information you shared, request a correction, or ask about deletion."] },
];

export const terms: ContentSection[] = [
  { title: "Using this website", paragraphs: ["Luxy Miles provides information about its marketing services and articles for ground transportation operators. Articles are general guidance. Decisions about your business should take account of your own circumstances."] },
  { title: "Service engagements", paragraphs: ["Pricing, deliverables, responsibilities, and timelines are agreed in writing before an engagement begins. An enquiry or strategy call is an opportunity to discuss your needs."] },
  { title: "Questions", paragraphs: ["Use the contact page if you have a question about using this website or engaging our services."] },
];

export const analyticsPrivacy: ContentSection = {
  title: "Optional analytics",
  paragraphs: ["If you allow analytics, Google Analytics helps us measure page use and interactions. We keep contact details and form answers out of analytics events. Use Analytics Preferences in the footer to change your choice."],
};
