export const analyticsEventName = "luxy-analytics";

export type AnalyticsEvent =
  | "cta_click"
  | "phone_click"
  | "email_click"
  | "contact_form_start"
  | "contact_form_submit"
  | "contact_form_success"
  | "contact_form_error"
  | "case_study_view"
  | "service_page_view"
  | "outbound_link_click";

export function trackEvent(name: AnalyticsEvent) {
  window.dispatchEvent(new CustomEvent<AnalyticsEvent>(analyticsEventName, { detail: name }));
}
