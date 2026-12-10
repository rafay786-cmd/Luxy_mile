"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { analyticsEventName, type AnalyticsEvent } from "@/lib/analytics";

type Preference = "allow" | "decline";
type AnalyticsWindow = Window & { dataLayer?: unknown[][]; gtag?: (...args: unknown[]) => void };
const preferenceKey = "luxy-analytics-preference";
let sessionPreference: Preference | undefined;

function readPreference() {
  if (sessionPreference) return sessionPreference;
  try {
    const saved = window.localStorage.getItem(preferenceKey);
    if (saved === "allow" || saved === "decline") return saved;
  } catch { /* Storage can be disabled. */ }
  return "unset";
}

function subscribe(callback: () => void) {
  window.addEventListener(preferenceKey, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(preferenceKey, callback);
    window.removeEventListener("storage", callback);
  };
}

const deniedAdvertising = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

function setCollection(id: string, allowed: boolean) {
  const browser = window as AnalyticsWindow;
  Object.assign(browser, { [`ga-disable-${id}`]: !allowed });
  if (!allowed && !browser.gtag) return;
  if (!browser.gtag) {
    browser.dataLayer ??= [];
    browser.gtag = (...args) => { browser.dataLayer?.push(args); };
    browser.gtag("consent", "default", { ...deniedAdvertising, analytics_storage: "denied" });
    browser.gtag("js", new Date());
    const script = document.createElement("script");
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.async = true;
    document.head.append(script);
  }
  browser.gtag("consent", "update", { ...deniedAdvertising, analytics_storage: allowed ? "granted" : "denied" });
  if (allowed) {
    browser.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_domain: window.location.hostname });
  } else {
    for (const value of document.cookie.split(";")) {
      const key = value.trim().split("=")[0];
      if (key === "_ga" || key.startsWith("_ga_")) {
        document.cookie = `${key}=; Max-Age=0; Path=/`;
        document.cookie = `${key}=; Max-Age=0; Path=/; Domain=${window.location.hostname}`;
      }
    }
  }
}

export function AnalyticsPreferences({ id }: { id: string }) {
  const pathname = usePathname();
  const preference = useSyncExternalStore(subscribe, readPreference, () => "loading");
  const [show, setShow] = useState<boolean | null>(null);
  const settings = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (preference === "allow" || preference === "decline") setCollection(id, preference === "allow");
  }, [id, preference]);

  useEffect(() => {
    if (preference !== "allow") return;
    const browser = window as AnalyticsWindow;
    const send = (event: AnalyticsEvent | "page_view") => {
      browser.gtag?.("event", event, { page_location: `${window.location.origin}${pathname}`, page_referrer: "" });
    };
    send("page_view");
    if (pathname.startsWith("/services/")) send("service_page_view");
    if (pathname.startsWith("/case-studies/")) send("case_study_view");

    function onEvent(event: Event) {
      send((event as CustomEvent<AnalyticsEvent>).detail);
    }
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (anchor.dataset.strategy !== undefined) send("cta_click");
      if (anchor.protocol === "tel:") send("phone_click");
      if (anchor.protocol === "mailto:") send("email_click");
      if ((anchor.protocol === "http:" || anchor.protocol === "https:") && anchor.origin !== window.location.origin) send("outbound_link_click");
    }
    window.addEventListener(analyticsEventName, onEvent);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(analyticsEventName, onEvent);
      document.removeEventListener("click", onClick);
    };
  }, [pathname, preference]);

  function choose(value: Preference) {
    try { window.localStorage.setItem(preferenceKey, value); } catch { sessionPreference = value; }
    window.dispatchEvent(new Event(preferenceKey));
    setShow(false);
    requestAnimationFrame(() => settings.current?.focus());
  }

  const visible = show ?? preference === "unset";
  return (
    <div className="analytics-preferences">
      <button ref={settings} className="text-link" type="button" aria-expanded={visible} aria-controls="analytics-choices" onClick={() => setShow(!visible)}>Analytics Preferences</button>
      <section id="analytics-choices" className="analytics-choices" hidden={!visible} aria-label="Analytics preferences">
        <p>Allow optional analytics to help Luxy Miles understand which pages and actions are useful.</p>
        <div className="button-row">
          <button type="button" className="button button--secondary" onClick={() => choose("decline")}>Decline Analytics</button>
          <button type="button" className="button button--primary" onClick={() => choose("allow")}>Allow Analytics</button>
        </div>
      </section>
    </div>
  );
}
