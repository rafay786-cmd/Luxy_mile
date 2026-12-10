import { z } from "zod";
import { businessTypes, spendRanges } from "@/const/contact";

const optional = (max: number) => z.string().trim().max(max).optional();
const businessValues = businessTypes.map(([value]) => value);

export const contactSchema = z.strictObject({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  businessName: z.string().trim().min(2, "Enter your business name.").max(150),
  email: z.email("Enter a valid work email.").trim().max(254),
  website: z.union([z.literal(""), z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: "Include https:// and a valid domain name." })]).optional(),
  phone: optional(40),
  businessType: z.enum(businessValues, { error: "Choose your business type." }),
  serviceArea: z.string().trim().min(2, "Enter your primary service area.").max(150),
  monthlyAdSpend: z.enum(["", ...spendRanges]).optional(),
  fleetSize: optional(40),
  interests: optional(200),
  context: optional(1000),
  challenge: z.string().trim().min(10, "Describe your main challenge in at least 10 characters.").max(3000),
  consent: z.literal(true, { error: "Confirm that we can contact you about your enquiry." }),
  websiteCompany: z.literal("").optional(),
});
