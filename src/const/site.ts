function publicUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const analyticsId = process.env.NEXT_PUBLIC_GA_ID?.trim();

export const site = {
  name: "Luxy Miles",
  analyticsId: analyticsId && /^G-[A-Z0-9]+$/.test(analyticsId) ? analyticsId : undefined,
  description: "Growth marketing for limousine, black car, and group transportation operators.",
  url: publicUrl(process.env.NEXT_PUBLIC_SITE_URL),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim(),
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim(),
  bookingUrl: publicUrl(process.env.NEXT_PUBLIC_BOOKING_URL),
  linkedin: publicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  indexable: process.env.NEXT_PUBLIC_INDEXING === "true",
  strategyLabel: "Book a Strategy Call",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export const strategyHref = site.bookingUrl ?? "/contact#enquiry";
export const phoneHref = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : undefined;
