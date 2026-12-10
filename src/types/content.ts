export type Photo = {
  src: string;
  alt: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type ContentSection = {
  title: string;
  paragraphs: string[];
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  intro: string;
  photo: Photo;
  cta: string;
  deliverables: ContentSection[];
  faqs: Faq[];
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  photo: Photo;
  topics: string[];
  minutes: number;
  relatedService: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  excerpt: string;
  photo: Photo;
  sections: ContentSection[];
  results: { value: string; label: string; definition: string; period: string; source: string; verified: boolean }[];
  testimonial?: { quote: string; attribution: string };
  permissionToPublish: boolean;
};
