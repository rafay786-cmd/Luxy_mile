import type { ComponentType } from "react";
import QualifiedLeads from "./measure-qualified-limo-leads.mdx";
import AirportCampaigns from "./structure-airport-transfer-campaigns.mdx";
import QuoteForm from "./mobile-quote-form-for-transportation.mdx";

export const articleBodies: Record<string, ComponentType> = {
  "measure-qualified-limo-leads": QualifiedLeads,
  "structure-airport-transfer-campaigns": AirportCampaigns,
  "mobile-quote-form-for-transportation": QuoteForm,
};
