import type { ContactFormValues } from "@/types/contact";

export const businessTypes = [
  ["limousine", "Limousine"],
  ["black-car", "Black car / chauffeur"],
  ["party-bus", "Party bus"],
  ["sprinter", "Sprinter"],
  ["minibus", "Minibus"],
  ["motorcoach", "Motorcoach"],
  ["other", "Other ground transportation"],
] as const;

export const spendRanges = ["Not advertising yet", "Under $2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000+", "Prefer to discuss"];

export const receiptCookie = "luxy-enquiry-received";


export const initialContactValues: ContactFormValues = {
  name: "",
  businessName: "",
  email: "",
  website: "",
  businessType: "",
  serviceArea: "",
  challenge: "",
  phone: "",
  fleetSize: "",
  monthlyAdSpend: "",
  interests: "",
  context: "",
  consent: false,
  websiteCompany: "",
};
