import type { z } from "zod";
import type { contactSchema } from "@/lib/contact-schema";

export type ContactDetails = z.output<typeof contactSchema>;
export type ContactFormValues = {
  [Field in keyof ContactDetails]-?: Field extends "consent" ? boolean : string;
};
export type ContactErrors = Partial<Record<keyof ContactDetails, string[]>>;
export type ContactResponse = { ok: true } | { ok: false; message: string; errors?: ContactErrors };
