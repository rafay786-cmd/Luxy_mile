import { createHash } from "node:crypto";
import { businessTypes } from "@/const/contact";
import type { ContactDetails } from "@/types/contact";

export function getDeliverySettings() {
  const { RESEND_API_KEY: token, CONTACT_FROM_EMAIL: from, CONTACT_TO_EMAIL: to } = process.env;
  return token && from && to ? { token, from, to } : null;
}

export async function deliverEnquiry(lead: ContactDetails, settings: NonNullable<ReturnType<typeof getDeliverySettings>>) {
  const businessType = businessTypes.find(([value]) => value === lead.businessType)?.[1];
  const text = [
    `Name: ${lead.name}`,
    `Business: ${lead.businessName}`,
    `Email: ${lead.email}`,
    `Website: ${lead.website || "Not supplied"}`,
    `Phone: ${lead.phone || "Not supplied"}`,
    `Business type: ${businessType}`,
    `Service area: ${lead.serviceArea}`,
    `Ad spend: ${lead.monthlyAdSpend || "Not supplied"}`,
    `Fleet size: ${lead.fleetSize || "Not supplied"}`,
    `Services of interest: ${lead.interests || "Not supplied"}`,
    "",
    "Growth challenge",
    lead.challenge,
    "",
    "Additional context",
    lead.context || "Not supplied",
    "",
    "The sender consented to a response about this enquiry.",
  ].join("\n");
  const idempotencyKey = createHash("sha256").update(text).digest("hex");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${settings.token}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `luxy-enquiry-${idempotencyKey}`,
    },
    body: JSON.stringify({
      from: settings.from, to: [settings.to], reply_to: lead.email,
      subject: "New Luxy Miles strategy enquiry", text,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Email provider returned ${response.status}`);
  const receipt: { id?: string } = await response.json();
  if (!receipt.id) throw new Error("Email provider did not return a delivery record");
}
