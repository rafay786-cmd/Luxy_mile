import { photos } from "@/const/photos";
import type { Faq, Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "google-ads", title: "Google Ads & PPC", shortTitle: "Google Ads",
    headline: "Be there when the right trips are being searched.",
    summary: "Reach people already looking for airport transfers, corporate travel, and group transportation.",
    intro: "Give your most valuable trips their own campaigns. We shape search advertising around your vehicles, service areas, availability, and the work your team wants to book.",
    photo: photos.ads, cta: "Discuss Your Ad Strategy",
    deliverables: [
      { title: "Campaigns built around your fleet", paragraphs: ["Separate airport transfers, executive travel, weddings, and group trips so each has the right budget, search terms, message, and landing page."] },
      { title: "Search terms and spending you can see", paragraphs: ["Review what triggered your ads, exclude irrelevant searches, and pace budgets around capacity and seasonal demand."] },
      { title: "Calls, quotes, and booked work", paragraphs: ["Track calls and forms. When your CRM captures quote and booking outcomes, feed those outcomes back into the campaign review."] },
    ],
    faqs: [
      { question: "What do you need to get started?", answer: "A view of your fleet, service areas, target trips, and existing account and tracking setup. Quote or booking data helps us evaluate lead quality." },
      { question: "How much should we spend?", answer: "We start with your market, route margins, and capacity, then agree on a test budget and how to evaluate it. Costs vary with demand and competition." },
    ],
  },
  {
    slug: "limo-seo", title: "SEO for Limousine Companies", shortTitle: "Limousine SEO",
    headline: "Make it easier for customers to find your services.",
    summary: "Build organic visibility with useful pages for the trips, vehicles, and markets you actually serve.",
    intro: "A traveler comparing airport pickup options and a planner booking a shuttle need different answers. We help your site give each customer a clear path from search to enquiry.",
    photo: photos.seo, cta: "Request an SEO Review",
    deliverables: [
      { title: "Technical review and intent mapping", paragraphs: ["Start with an audit of crawlability, page speed, and page hierarchy. Map priority searches to the pages that can answer them best."] },
      { title: "Useful service and market pages", paragraphs: ["Plan service, fleet, airport, and location content around genuine operating details. Improve headings, metadata, image descriptions, and internal links."] },
      { title: "Content, authority, and reporting", paragraphs: ["Build useful resources, pursue relevant industry coverage, and monitor search visibility and enquiries through Search Console and analytics."] },
    ],
    faqs: [{ question: "When will we see progress?", answer: "Organic search usually takes time. The pace depends on your site's starting point, competition, and publishing capacity. We agree on milestones for improvements we can measure." }],
  },
  {
    slug: "website-design", title: "Website Design & Conversion", shortTitle: "Website Design",
    headline: "Give good prospects an easy way to request a quote.",
    summary: "Make your fleet easy to compare and your next step clear on every screen.",
    intro: "Your website should do some of the work your dispatch team repeats every day. Give visitors clear options, useful fleet information, and a quote form they can finish on a phone.",
    photo: photos.websites, cta: "Discuss Your Website",
    deliverables: [
      { title: "An architecture built around the trip", paragraphs: ["Organize services and fleet pages around real decisions such as passenger capacity, luggage, pickup logistics, and event requirements."] },
      { title: "A shorter route to an enquiry", paragraphs: ["Use prominent contact options, focused landing pages, and lean quote forms. Show approved reviews and proof where customers are deciding."] },
      { title: "A measured launch", paragraphs: ["Plan content migration and redirects, build for mobile speed, and verify calls, forms, and conversion tracking before launch."] },
    ],
    faqs: [{ question: "Can we improve our existing site?", answer: "Yes. We can start by reviewing mobile performance, the quote flow, and your highest-value landing pages to decide what to keep and where to invest." }],
  },
  {
    slug: "local-seo", title: "Local SEO & Google Business Profile", shortTitle: "Local SEO",
    headline: "Show up in the places your fleet serves.",
    summary: "Improve how your business appears in local search and Maps with accurate information.",
    intro: "An accurate local presence helps customers work out whether you serve their airport, venue, or office. We help your profile and website answer those questions consistently.",
    photo: photos.local, cta: "Discuss Local Visibility",
    deliverables: [
      { title: "Accurate profiles and listings", paragraphs: ["Review eligible locations and service areas, categories, phone details, descriptions, photos, and relevant listings for consistency."] },
      { title: "Local pages with practical detail", paragraphs: ["Build genuinely useful pages around pickup instructions, airport logistics, event venues, or other information your customers need."] },
      { title: "Reviews and local reporting", paragraphs: ["Plan review requests and responses, then track profile calls, site visits, and other available measures of local visibility."] },
    ],
    faqs: [{ question: "Can we cover several nearby cities?", answer: "Yes, when your operation genuinely serves them. We focus on accurate service areas and pages that add useful information for each market." }],
  },
  {
    slug: "lead-automation", title: "Lead Follow-Up & CRM Automation", shortTitle: "Lead Automation",
    headline: "Bring every quote request into view.",
    summary: "Route enquiries faster, assign follow-up, and see which quotes turn into bookings.",
    intro: "A lead needs a clear owner from the moment it arrives. We help your team build a follow-up process that works through busy dispatch shifts and across service areas.",
    photo: photos.automation, cta: "Discuss Your Lead Process",
    deliverables: [
      { title: "Capture and assign enquiries", paragraphs: ["Bring forms and supported call activity into a shared pipeline. Assign each enquiry to a person or team with a clear next action."] },
      { title: "Acknowledgements and reminders", paragraphs: ["Design consent-aware email or SMS follow-up around first contact, pending quotes, and handoffs. Confirm compatibility with your CRM before implementation."] },
      { title: "Track what happens after the quote", paragraphs: ["Record quote status, won and lost work, and common reasons for lost bookings so you can see where the process needs attention."] },
    ],
    faqs: [{ question: "Will this work with our CRM?", answer: "We review your existing tools, their available integrations, and your workflow before recommending an implementation." }],
  },
  {
    slug: "reputation", title: "Reputation & Reviews", shortTitle: "Reputation & Reviews",
    headline: "Make genuine customer feedback easier to earn.",
    summary: "Build a consistent way to ask for reviews and respond to them thoughtfully.",
    intro: "Reviews help customers understand how a transportation business handles the details that matter. Put a repeatable process behind asking for feedback and getting it to the right people.",
    photo: photos.reputation, cta: "Discuss Your Review Strategy",
    deliverables: [
      { title: "Review requests at the right point", paragraphs: ["Create a straightforward request after completed trips that goes to eligible customers and leaves them free to share their experience."] },
      { title: "Monitoring and responses", paragraphs: ["Agree on who monitors new feedback, how to respond promptly, and when to move a sensitive issue to a private support channel."] },
      { title: "Feedback your operation can act on", paragraphs: ["Group repeat themes such as arrival communication and vehicle expectations so your team can spot ways to improve."] },
    ],
    faqs: [{ question: "Do you write customer reviews?", answer: "Customers write their own reviews. We help your team request feedback, respond, and bring what it learns back into the operation." }],
  },
];

export const serviceFaqs: Faq[] = [
  { question: "Do we need all six services?", answer: "We start with your biggest opportunity. For one operator, that means fixing a quote form. For another, it means putting search budget behind specific routes or vehicle categories." },
  { question: "Can you work with our current website and tools?", answer: "We start with what you already use. The review shows which changes fit your current setup and where a different tool may be worth considering." },
  { question: "What happens during the strategy call?", answer: "We discuss your fleet, market, current marketing, and booking goals. Then we identify where to investigate first and what information would help." },
];
