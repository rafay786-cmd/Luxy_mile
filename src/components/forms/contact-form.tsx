"use client";

import { FormikProvider, useFormik, type FormikErrors, type FormikHelpers } from "formik";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { z } from "zod";
import { businessTypes, initialContactValues, spendRanges } from "@/const/contact";
import { trackEvent } from "@/lib/analytics";
import { contactSchema } from "@/lib/contact-schema";
import type { ContactErrors, ContactFormValues, ContactResponse } from "@/types/contact";
import { FormField } from "./form-field";

type ContactStatus = { message?: string; accepted?: boolean };

export function ContactForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const started = useRef(false);
  const submitting = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const errorBox = useRef<HTMLParagraphElement>(null);
  const options = useRef<HTMLDetailsElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  function showError(actions: FormikHelpers<ContactFormValues>, message: string, fieldErrors: ContactErrors = {}) {
    const errors: FormikErrors<ContactFormValues> = {};
    for (const field of Object.keys(initialContactValues) as (keyof ContactFormValues)[]) {
      const error = fieldErrors[field]?.[0];
      if (error) errors[field] = error;
    }

    trackEvent("contact_form_error");
    actions.setStatus({ message });
    actions.setErrors(errors);
    if (["phone", "monthlyAdSpend", "fleetSize", "interests", "context"].some((field) => field in errors) && options.current) {
      options.current.open = true;
    }
    requestAnimationFrame(() => {
      const field = Object.keys(errors).find((key) => key !== "websiteCompany");
      const target = field ? form.current?.querySelector<HTMLElement>(`[name="${field}"]`) : errorBox.current;
      target?.focus();
    });
  }

  const formik = useFormik<ContactFormValues>({
    initialValues: initialContactValues,
    validateOnBlur: false,
    validateOnChange: false,
    async onSubmit(values, actions) {
      const website = values.website.trim();
      const parsed = contactSchema.safeParse({
        ...values,
        website: website && !/^[a-z][a-z\d+.-]*:/i.test(website) ? `https://${website}` : website,
        email: values.email.trim(),
        websiteCompany: honeypot.current?.value || values.websiteCompany,
      });
      if (!parsed.success) {
        submitting.current = false;
        showError(actions, "Check the highlighted fields and try again.", z.flattenError(parsed.error).fieldErrors);
        return;
      }

      actions.setStatus(undefined);
      trackEvent("contact_form_submit");
      let accepted = false;
      try {
        const response = await fetch("/api/contact", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data),
        });
        const result = await response.json() as ContactResponse;
        if (response.ok && result.ok) {
          accepted = true;
          actions.setStatus({ accepted: true });
          trackEvent("contact_form_success");
          router.push("/thank-you");
        } else {
          showError(actions, result.ok ? "We couldn't confirm your submission. Please try again." : result.message, result.ok ? {} : result.errors);
        }
      } catch {
        showError(actions, "We couldn't confirm your submission. Check your connection and try again.");
      } finally {
        if (!accepted) submitting.current = false;
      }
    },
  });

  const status: ContactStatus | undefined = formik.status;
  const pending = formik.isSubmitting || status?.accepted;
  const consent = formik.getFieldProps({ name: "consent", type: "checkbox" });
  const consentError = formik.errors.consent;

  return (
    <FormikProvider value={formik}>
      <form id="enquiry" ref={form} className="contact-form" data-motion-reveal onSubmit={(event) => {
        if (!configured || submitting.current) {
          event.preventDefault();
          return;
        }
        submitting.current = true;
        formik.handleSubmit(event);
      }} onFocus={(event) => {
        if (!started.current && event.target.matches("input, select, textarea")) {
          started.current = true;
          trackEvent("contact_form_start");
        }
      }} noValidate aria-labelledby="enquiry-title">
        <h2 id="enquiry-title">Tell us about your operation.</h2>
        {!configured && <p className="preview-note">Online enquiries are currently unavailable.</p>}
        <div className="contact-fields">
          <FormField name="name" label="Full name">{(field) => <input {...field} autoComplete="name" maxLength={100} required />}</FormField>
          <FormField name="businessName" label="Business name">{(field) => <input {...field} autoComplete="organization" maxLength={150} required />}</FormField>
          <FormField name="email" label="Work email">{(field) => <input {...field} type="email" autoComplete="email" maxLength={254} required />}</FormField>
          <FormField name="website" label="Business website" optional>{(field) => <input {...field} inputMode="url" autoComplete="url" maxLength={250} />}</FormField>
          <FormField name="businessType" label="Business type">{(field) => <select {...field} required><option value="" disabled>Choose one</option>{businessTypes.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>}</FormField>
          <FormField name="serviceArea" label="Primary service area">{(field) => <input {...field} maxLength={150} required />}</FormField>
          <FormField name="challenge" label="Main growth challenge" wide>{(field) => <textarea {...field} maxLength={3000} required />}</FormField>
          <details className="form-optional" ref={options}>
            <summary>Add more business details (optional)<ChevronDown size={18} aria-hidden /></summary>
            <div className="contact-fields" data-motion-panel>
              <FormField name="phone" label="Phone">{(field) => <input {...field} type="tel" autoComplete="tel" maxLength={40} />}</FormField>
              <FormField name="fleetSize" label="Fleet size">{(field) => <input {...field} inputMode="numeric" maxLength={40} />}</FormField>
              <FormField name="monthlyAdSpend" label="Monthly ad spend">{(field) => <select {...field}><option value="">Choose a range</option>{spendRanges.map((range) => <option key={range}>{range}</option>)}</select>}</FormField>
              <FormField name="interests" label="Services of interest">{(field) => <input {...field} maxLength={200} />}</FormField>
              <FormField name="context" label="Additional context" wide>{(field) => <textarea {...field} maxLength={1000} />}</FormField>
            </div>
          </details>
        </div>
        <div className="form-honeypot" aria-hidden="true"><label htmlFor="websiteCompany">Leave this field empty</label><input {...formik.getFieldProps("websiteCompany")} ref={honeypot} type="text" id="websiteCompany" autoComplete="off" tabIndex={-1} /></div>
        <div className="mt-4">
          <label className="check-label" htmlFor="consent"><input id="consent" name={consent.name} type="checkbox" checked={consent.checked} onChange={consent.onChange} onBlur={consent.onBlur} required aria-invalid={!!consentError} aria-describedby={consentError ? "consent-error privacy-note" : "privacy-note"} />Luxy Miles can contact me about my enquiry.</label>
          {consentError && <p id="consent-error" className="field-error">{consentError}</p>}
          <p id="privacy-note" className="privacy-note">Read our <a className="text-link" href="/privacy" target="_blank" rel="noopener">privacy policy</a> for how we handle your details.</p>
        </div>
        {status?.message && <p className="form-error" role="alert" tabIndex={-1} ref={errorBox}>{status.message}</p>}
        <button type="submit" className="button button--primary form-submit" disabled={!configured || pending}>{pending ? "Sending…" : "Send My Enquiry"}</button>
      </form>
    </FormikProvider>
  );
}
