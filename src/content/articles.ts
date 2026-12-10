import { photos } from "@/const/photos";
import type { Article } from "@/types/content";

export const articles: Article[] = [
  {
    slug: "measure-qualified-limo-leads", title: "What counts as a qualified limo lead?",
    category: "Lead Follow-Up", excerpt: "A simple way to separate enquiries your team can serve from the ones that only inflate a report.",
    publishedAt: "2026-12-10", author: "Luxy Miles", photo: photos.automation, relatedService: "lead-automation",
    topics: ["Start with the trips you can serve", "Give every enquiry a clear status", "Review the sources behind booked trips"],
    minutes: 2,
  },
  {
    slug: "structure-airport-transfer-campaigns", title: "How to structure Google Ads for airport transfers",
    category: "Google Ads", excerpt: "Give your airport routes budgets and landing pages that reflect how people book them.",
    publishedAt: "2026-12-10", author: "Luxy Miles", photo: photos.ads, relatedService: "google-ads",
    topics: ["Choose routes with room to grow", "Keep the ad and landing page in agreement", "Use enquiries to refine the campaign"],
    minutes: 2,
  },
  {
    slug: "mobile-quote-form-for-transportation", title: "Make your mobile quote form easier to finish",
    category: "Website Conversion", excerpt: "Ask for the trip details your team needs and make the next step clear on a small screen.",
    publishedAt: "2026-12-10", author: "Luxy Miles", photo: photos.websites, relatedService: "website-design",
    topics: ["Write down what a usable enquiry needs", "Make the form straightforward on a phone", "Test the experience on a real device"],
    minutes: 2,
  },
];

